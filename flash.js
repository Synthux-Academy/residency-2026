/* Upload to device: fetches a residency firmware .bin, reads where it runs from its Cortex-M vector table,
   and flashes it over WebUSB with vendor/webdfu. Adapted from simple-touch-labels/flash.js.
   GitHub release downloads send no CORS header, so release assets come through FIRMWARE_PROXY with SHA-256
   verification. If a release cannot be fetched, the dialog falls back to the archived .bin in this repo.
   The Daisy bootloader is libDaisy's own build for the built-in USB port, with a 2-second wait. */

const DAISY_PROGRAMMER = 'https://flash.daisy.audio/';
const BOOTLOADER_FILE = 'vendor/libdaisy/dsy_bootloader_v6_4-intdfu-2000ms.bin';
const FIRMWARE_PROXY = 'https://simple-touch-firmware.jonwtr.workers.dev/';
const LOCAL_REPO = 'Synthux-Academy/residency-2026';
const ADDR_INTERNAL = 0x08000000;
const ADDR_QSPI = 0x90040000;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[c]));
}

function escAttr(s) {
  return esc(s).replace(/'/g, '&#39;');
}

function normRepo(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

/* The first two words of a Cortex-M image: initial stack pointer, reset handler (odd: Thumb).
   libDaisy's linker scripts place the reset handler by APP_TYPE: BOOT_NONE in internal flash, BOOT_QSPI in QSPI from
   0x90040000, BOOT_SRAM in AXI SRAM (the bootloader copies it there from QSPI). Returns internal | qspi | sram | unknown. */
function firmwareKind(buf) {
  if (buf.byteLength < 8) return 'unknown';
  const v = new DataView(buf);
  const sp = v.getUint32(0, true);
  const reset = v.getUint32(4, true);
  const within = (n, a, b) => n >= a && n < b;
  const stackInRam =
    within(sp, 0x20000000, 0x20020001) ||
    within(sp, 0x24000000, 0x24080001) ||
    within(sp, 0x30000000, 0x30048001) ||
    within(sp, 0x38000000, 0x38010001);
  if (!stackInRam || !(reset & 1)) return 'unknown';
  if (within(reset, 0x08000000, 0x08020000)) return 'internal';
  if (within(reset, 0x90040000, 0x90800000)) return 'qspi';
  if (within(reset, 0x24000000, 0x24080000)) return 'sram';
  return 'unknown';
}

/* The GitHub release API sends CORS headers; only the asset files behind it do not.
   A .bin named bootloader is left out: it is installed once, not uploaded as the firmware. */
async function fetchRelease(owner, repo, tag) {
  const endpoint = tag
    ? `https://api.github.com/repos/${owner}/${repo}/releases/tags/${encodeURIComponent(tag)}`
    : `https://api.github.com/repos/${owner}/${repo}/releases/latest`;
  const r = await fetch(endpoint);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('release list ' + r.status);
  const j = await r.json();
  return {
    tag: String(j.tag_name || tag || ''),
    assets: (j.assets || [])
      .filter(a => /\.bin$/i.test(a.name) && !/bootloader/i.test(a.name))
      .map(a => ({
        name: a.name,
        size: a.size,
        url: a.browser_download_url,
        digest: a.digest || '',
      })),
  };
}

/* a.digest is GitHub's sha256:<hex> of the asset, so a proxy cannot change the file unnoticed. */
async function downloadReleaseAsset(a) {
  const r = await fetch(`${FIRMWARE_PROXY}?url=${encodeURIComponent(a.url)}`);
  if (!r.ok) throw new Error('download ' + r.status);
  const bytes = await r.arrayBuffer();
  if (a.digest && crypto.subtle) {
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    const hex = [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
    if ('sha256:' + hex !== a.digest.toLowerCase()) throw new Error('checksum mismatch');
  }
  return bytes;
}

function flashAdvice(kind) {
  const go = 'Press <b>Connect and flash</b> and choose the DFU device in the list.';
  if (kind === 'internal') {
    return {
      warn: false,
      html: `<p><b>Internal flash.</b> This firmware runs from the Daisy's internal flash (<code>0x08000000</code>) and does not use the Daisy bootloader.</p>
        <ol><li data-step="enter">Connect the Simple Touch with a USB data cable, then hold <b>BOOT</b>, tap <b>RESET</b>, let go of <b>BOOT</b>.</li><li data-step="flash">${go}</li></ol>
        <p>If this Daisy has the Daisy bootloader, this upload replaces it. A firmware that needs the bootloader won't start until the bootloader is installed again.</p>`,
    };
  }
  if (kind === 'qspi' || kind === 'sram') {
    const where = kind === 'qspi'
      ? 'This firmware runs from QSPI flash'
      : 'This firmware is stored in QSPI flash and runs from SRAM';
    return {
      warn: true,
      html: `<p><b>Needs the Daisy bootloader.</b> ${where} (written to <code>0x90040000</code>). It only starts through the Daisy bootloader, so the bootloader has to be on the Daisy first.</p>
        <ol><li data-step="boot">Once per Daisy, connect the Simple Touch with a USB data cable, then hold <b>BOOT</b>, tap <b>RESET</b>, let go of <b>BOOT</b>. Press <b>Install bootloader</b> and choose the DFU device in the list. This replaces the firmware in internal flash.</li>
        <li data-step="enter">Tap <b>RESET</b>, then press <b>BOOT</b> while the LED pulses slowly (about 2 seconds). The bootloader keeps waiting.</li>
        <li data-step="flash">${go}</li></ol>
        <p>More in the <a href="https://docs.daisy.audio/tutorials/_a7_Getting-Started-Daisy-Bootloader" target="_blank" rel="noopener">Daisy bootloader docs ↗</a>.</p>`,
    };
  }
  return {
    warn: true,
    html: `<p><b>This file is not a Daisy firmware.</b> Its first bytes do not point to internal flash, QSPI flash or SRAM. Choose the firmware's <code>.bin</code> file.</p>`,
  };
}

/* Interface names say which DFU the Daisy is in: the ROM lists internal flash, the Daisy bootloader lists QSPI.
   Both answer as 0483:df11, so the USB ID cannot tell them apart. */
async function daisyInterface(usb, kind, installing) {
  const list = dfu.findDeviceDfuInterfaces(usb);
  if (list.some(i => i.name == null)) {
    const t = new dfu.Device(usb, list[0]);
    await usb.open();
    await usb.selectConfiguration(1);
    const names = await t.readInterfaceNames();
    await t.close();
    for (const i of list) {
      if (i.name == null) {
        i.name = names[i.configuration.configurationValue][i.interface.interfaceNumber][i.alternate.alternateSetting];
      }
    }
  }
  const qspi = list.find(i => /0x9000|0x9004/.test(i.name || ''));
  const internal = list.find(i => /0x08000000/.test(i.name || ''));
  if (kind === 'internal') {
    if (internal && !qspi) return internal;
    if (qspi && installing) {
      throw Object.assign(
        new Error('The Daisy bootloader is already on this Daisy. Press Connect and flash.'),
        { note: true }
      );
    }
    throw new Error(
      qspi
        ? 'The Daisy is in its bootloader, and this firmware goes to internal flash. Hold BOOT, tap RESET, let go of BOOT, then press Connect and flash again.'
        : 'This USB device has no internal flash to write to. Connect the Daisy in DFU mode.'
    );
  }
  if (qspi) return qspi;
  throw new Error(
    'The Daisy is in DFU mode, and this firmware needs the Daisy bootloader. Tap RESET, press BOOT while the LED pulses slowly, then press Connect and flash again. If the LED does not pulse, install the bootloader first.'
  );
}

/* Erases, writes and restarts. A wrong mode throws before anything is erased. */
async function writeFirmware(bytes, kind, onStep, onProgress, installing = false) {
  const usb = await navigator.usb.requestDevice({ filters: [{ vendorId: 0x0483, productId: 0xdf11 }] });
  const settings = await daisyInterface(usb, kind, installing);
  const dev = new dfuse.Device(usb, settings);
  dev.logInfo = onStep;
  dev.logWarning = dev.logError = () => {};
  dev.logProgress = onProgress;
  const addr = kind === 'internal' ? ADDR_INTERNAL : ADDR_QSPI;
  const seg = dev.getSegment(addr);
  if (!seg || !seg.writable) {
    throw new Error('The Daisy does not list 0x' + addr.toString(16) + ' as writable. Reconnect it and try again.');
  }
  dev.startAddress = addr;
  await dev.open();
  try {
    let size = 1024;
    const conf = dfu.parseConfigurationDescriptor(await dev.readConfigurationDescriptor(0));
    const func = conf.descriptors.find(x => x.bDescriptorType === 0x21 && 'bcdDFUVersion' in x);
    if (func && func.wTransferSize) size = func.wTransferSize;
    const st = await dev.getStatus();
    if (st.state === dfu.dfuERROR) await dev.clearStatus();
    await dev.do_download(size, bytes, true);
  } finally {
    await dev.close();
  }
}

/* Resolves to null if the file is missing or is not a Daisy image, such as an HTML error page. */
async function loadBootloader() {
  try {
    const r = await fetch(BOOTLOADER_FILE);
    if (!r.ok) return null;
    const bytes = await r.arrayBuffer();
    return firmwareKind(bytes) === 'internal' ? bytes : null;
  } catch (e) {
    return null;
  }
}

function fileNameFromUrl(url) {
  try {
    return decodeURIComponent(new URL(url, location.href).pathname.split('/').pop() || 'firmware.bin');
  } catch (e) {
    return String(url || 'firmware.bin').split('/').pop();
  }
}

function openFlash({ name = '', url = '', repo = '', releasesUrl = '', localFile = '', list = null } = {}) {
  const hasUsb = !!navigator.usb;
  const d = document.createElement('dialog');
  d.className = 'flash';
  d.innerHTML = `<form method="dialog" class="modal">
    <div class="mhead"><span id="fTitle">Upload to device${name ? ' · ' + esc(name) : ''}</span><button class="btn-outline" id="fClose">Close</button></div>
    <select id="fFwPick" aria-label="Residency firmware" hidden></select>
    <p class="flash-hint" id="fSrc"></p>
    <select id="fAssetPick" aria-label="Release binary" hidden></select>
    <details id="fLocal"><summary>Use a file from this computer</summary><input type="file" accept=".bin,application/octet-stream" aria-label="Firmware .bin file"></details>
    <section class="flash-notice" id="fAdvice" hidden aria-live="polite"></section>
    ${hasUsb
      ? '<div class="flashgo"><button type="button" class="btn-outline" id="fBoot" hidden title="Writes the Daisy bootloader to internal flash">Install bootloader</button><button type="button" class="btn-solid" id="fGo" disabled>Connect and flash</button><progress id="fBar" max="1" value="0" hidden></progress><span class="flash-status" id="fStatus" aria-live="polite"></span></div>'
      : '<p class="flash-hint flash-warn">This browser has no WebUSB, so it cannot reach the Daisy. Open this page over HTTPS in Chrome or Edge to upload.</p>'}
    <p class="flash-hint">On Windows the first upload can need the <a href="https://docs.daisy.audio/tutorials/zadig" target="_blank" rel="noopener">WinUSB driver ↗</a>. If the upload fails, try the <a href="${DAISY_PROGRAMMER}" target="_blank" rel="noopener">Daisy Web Programmer ↗</a>.</p>
  </form>`;

  const q = s => d.querySelector(s);
  const titleEl = q('#fTitle');
  const fwPick = q('#fFwPick');
  const src = q('#fSrc');
  const assetPick = q('#fAssetPick');
  const local = q('#fLocal');
  const box = q('#fAdvice');
  const boot = q('#fBoot');
  const go = q('#fGo');
  const bar = q('#fBar');
  const status = q('#fStatus');
  const close = q('#fClose');

  let fw = null;
  let busy = false;
  let loads = 0;
  let bootFile = null;
  const done = new Set(); // completed steps in this dialog: boot | enter | flash

  const mark = () => box.querySelectorAll('li[data-step]').forEach(li => li.classList.toggle('done', done.has(li.dataset.step)));
  const say = (t, bad, ok) => {
    if (status) {
      status.textContent = t;
      status.classList.toggle('err', !!bad);
      status.classList.toggle('ok', !!ok);
    }
  };
  const ready = () => {
    if (go) {
      go.disabled = busy || !fw || fw.kind === 'unknown';
      boot.disabled = busy;
    }
  };

  function show(bytes, label) {
    const kind = firmwareKind(bytes);
    const advice = flashAdvice(kind);
    const needsBoot = kind === 'qspi' || kind === 'sram';
    fw = { bytes, kind, label };
    box.hidden = false;
    box.classList.toggle('warn', advice.warn);
    box.innerHTML = advice.html;
    done.delete('enter');
    done.delete('flash');
    mark(); // switching files keeps bootloader marked done
    if (bar) bar.hidden = true;
    if (boot) boot.hidden = !needsBoot;
    // Fetch bootloader now because requestDevice must run directly inside the button click.
    if (needsBoot && hasUsb && !bootFile) bootFile = loadBootloader();
    say('');
    ready();
  }

  function manual(html) {
    src.innerHTML = html;
    local.open = true;
  }

  function releaseLinkOf(item) {
    const target = item.releasesUrl || (item.repo ? normRepo(item.repo) + '/releases/latest' : item.url);
    return target ? ` <a href="${escAttr(target)}" target="_blank" rel="noopener">Download .bin ↗</a>` : '';
  }

  async function tryLocalSnapshot(item, reason, n) {
    if (item.localFile) {
      try {
        const r = await fetch('./' + item.localFile);
        if (r.ok) {
          const bytes = await r.arrayBuffer();
          if (n !== loads) return true;
          if (firmwareKind(bytes) !== 'unknown') {
            const fname = item.localFile.split('/').pop();
            const kb = Math.round(bytes.byteLength / 1024);
            const relLink = releaseLinkOf(item);
            src.innerHTML = `Archived snapshot: <code>${esc(fname)}</code> (${kb} KB). Live download failed (${esc(reason)}).${relLink}`;
            show(bytes, fname);
            return true;
          }
        }
      } catch (e) {
        // Fall through to manual file picker.
      }
    }
    if (n === loads) {
      const relLink = releaseLinkOf(item);
      manual(`The firmware could not be downloaded (${esc(reason)}). Download the <code>.bin</code> from${relLink || ' the project links'}, then choose it below.`);
    }
    return false;
  }

  async function pullReleaseAsset(rel, asset, item) {
    const n = ++loads;
    fw = null;
    box.hidden = true;
    if (boot) boot.hidden = true;
    ready();
    const label = rel.tag ? `${rel.tag} · ${asset.name}` : asset.name;
    src.textContent = `Downloading ${label}…`;
    try {
      const bytes = await downloadReleaseAsset(asset);
      if (n !== loads) return;
      const kb = Math.round(bytes.byteLength / 1024);
      src.textContent = `Release ${label} (${kb} KB)`;
      show(bytes, asset.name);
    } catch (err) {
      if (n === loads) await tryLocalSnapshot(item, err.message, n);
    }
  }

  async function loadItem(item) {
    const n = ++loads;
    fw = null;
    box.hidden = true;
    assetPick.hidden = true;
    if (boot) boot.hidden = true;
    titleEl.textContent = `Upload to device${item.name ? ' · ' + item.name : ''}`;
    ready();

    const targetUrl = String(item.url || '').trim();
    if (!targetUrl && !item.localFile) {
      manual('Choose a firmware <code>.bin</code> file below.');
      return;
    }

    // 1. Same-repository raw link: load straight from this site.
    const sameRepo = targetUrl.match(new RegExp(`^https://github\\.com/${LOCAL_REPO}/raw/[^/]+/(.+\\.bin)$`, 'i'));
    if (sameRepo) {
      const relPath = sameRepo[1];
      const fname = fileNameFromUrl(relPath);
      src.textContent = `Loading ${fname}…`;
      try {
        const r = await fetch('./' + relPath);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const bytes = await r.arrayBuffer();
        if (n !== loads) return;
        src.textContent = `Residency firmware: ${fname} (${Math.round(bytes.byteLength / 1024)} KB)`;
        show(bytes, fname);
      } catch (err) {
        if (n === loads) manual(`Could not load <code>${esc(fname)}</code> (${esc(err.message)}). Choose a <code>.bin</code> below.`);
      }
      return;
    }

    // 2. External GitHub raw file link: fetch via raw.githubusercontent.com (sends CORS).
    const ghRaw = targetUrl.match(/^https:\/\/github\.com\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/raw\/([^/]+)\/(.+\.bin)$/i);
    if (ghRaw) {
      const [, owner, repoName, ref, filePath] = ghRaw;
      const fname = fileNameFromUrl(filePath);
      src.textContent = `Downloading ${fname}…`;
      try {
        const r = await fetch(`https://raw.githubusercontent.com/${owner}/${repoName}/${ref}/${filePath}`);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const bytes = await r.arrayBuffer();
        if (n !== loads) return;
        src.textContent = `Repository file: ${fname} (${Math.round(bytes.byteLength / 1024)} KB)`;
        show(bytes, fname);
      } catch (err) {
        if (n === loads) await tryLocalSnapshot(item, err.message, n);
      }
      return;
    }

    // 3. GitHub pinned release tag download: fetch asset via proxy and verify digest when available.
    const ghTag = targetUrl.match(/^https:\/\/github\.com\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/releases\/download\/([^/?#]+)\/([^/?#]+\.bin)$/i);
    if (ghTag) {
      const [, owner, repoName, tag, rawName] = ghTag;
      const fname = decodeURIComponent(rawName);
      if (!FIRMWARE_PROXY) {
        await tryLocalSnapshot(item, 'no proxy configured', n);
        return;
      }
      src.textContent = `Reading release ${tag}…`;
      let digest = '';
      try {
        const rel = await fetchRelease(owner, repoName, tag);
        if (n !== loads) return;
        const match = rel && rel.assets.find(a => a.name.toLowerCase() === fname.toLowerCase());
        if (match) digest = match.digest || '';
      } catch (e) {
        // Digest lookup is best-effort; still attempt the proxy download.
      }
      if (n !== loads) return;
      await pullReleaseAsset({ tag }, { name: fname, url: targetUrl, digest }, item);
      return;
    }

    // 4. GitHub latest release download: read latest release metadata, pick asset, download via proxy.
    const ghLatest = targetUrl.match(/^https:\/\/github\.com\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)\/releases\/latest\/download\/([^/?#]+\.bin)$/i);
    if (ghLatest) {
      const [, owner, repoName, rawName] = ghLatest;
      const preferred = decodeURIComponent(rawName).toLowerCase();
      if (!FIRMWARE_PROXY) {
        await tryLocalSnapshot(item, 'no proxy configured', n);
        return;
      }
      src.textContent = 'Reading the latest release…';
      let rel = null;
      try {
        rel = await fetchRelease(owner, repoName, '');
      } catch (err) {
        if (n === loads) await tryLocalSnapshot(item, err.message, n);
        return;
      }
      if (n !== loads) return;
      if (!rel || !rel.assets.length) {
        await tryLocalSnapshot(item, 'no .bin asset in latest release', n);
        return;
      }
      let idx = rel.assets.findIndex(a => a.name.toLowerCase() === preferred);
      if (idx < 0) idx = 0;
      if (rel.assets.length > 1) {
        assetPick.replaceChildren(...rel.assets.map((a, i) => new Option(a.name, String(i))));
        assetPick.value = String(idx);
        assetPick.hidden = false;
        assetPick.onchange = () => pullReleaseAsset(rel, rel.assets[+assetPick.value], item);
      }
      await pullReleaseAsset(rel, rel.assets[idx], item);
      return;
    }

    // 5. Fallback to local archived file if provided.
    await tryLocalSnapshot(item, 'unsupported URL', n);
  }

  q('input[type=file]').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    loads++; // cancel any download still running
    assetPick.hidden = true;
    src.textContent = `${f.name} (${Math.round(f.size / 1024)} KB)`;
    show(await f.arrayBuffer(), f.name);
  };

  /* A step is ticked only when its write finishes. clear: steps this action makes stale; add: steps ticked on success. */
  async function run(write, doneText, clear, add) {
    busy = true;
    ready();
    close.disabled = true;
    fwPick.disabled = true;
    assetPick.disabled = true;
    bar.hidden = false;
    bar.value = 0;
    say('Choose the DFU device in the list.');
    clear.forEach(s => done.delete(s));
    mark();
    try {
      await write(t => say(t), (sent, total) => {
        if (total) bar.value = sent / total;
      });
      add.forEach(s => done.add(s));
      say('✓ ' + doneText(), false, true);
    } catch (err) {
      if (err && err.name === 'NotFoundError') {
        say(''); // user closed the USB chooser
      } else if (err && err.note) {
        done.add('boot');
        done.add('enter');
        say('✓ ' + err.message, false, true);
      } else {
        say(String((err && err.message) || err), true);
      }
    }
    bar.hidden = true;
    mark();
    busy = false;
    close.disabled = false;
    fwPick.disabled = false;
    assetPick.disabled = false;
    ready();
  }

  if (go) {
    go.onclick = () =>
      run(
        (step, prog) => writeFirmware(fw.bytes, fw.kind, step, prog),
        () => `Flashed ${fw.label}. The Daisy restarts by itself. If it does not, press RESET.`,
        ['enter', 'flash'],
        ['boot', 'enter', 'flash']
      );
    boot.onclick = () =>
      run(
        async (step, prog) => {
          const bytes = await bootFile;
          if (!bytes) {
            throw new Error('The bootloader file could not be loaded. Reload this page and try again, or install it with the Daisy Web Programmer.');
          }
          await writeFirmware(bytes, 'internal', step, prog, true);
        },
        () => `Bootloader installed. ${fw ? fw.label : 'The firmware'} is not uploaded yet. Complete step 2, then press Connect and flash. Until then, a firmware already in QSPI flash can still start.`,
        ['boot', 'enter', 'flash'],
        ['boot']
      );
  }

  d.addEventListener('cancel', e => {
    if (busy) e.preventDefault();
  });
  d.onclose = () => d.remove();
  document.body.append(d);
  d.showModal();

  if (Array.isArray(list) && list.length && !url && !localFile) {
    fwPick.replaceChildren(
      new Option('Choose a residency firmware…', ''),
      ...list.map((item, i) => new Option(item.name, String(i)))
    );
    fwPick.hidden = false;
    fwPick.onchange = () => {
      if (fwPick.value === '') return;
      loadItem(list[+fwPick.value]);
    };
    manual('Choose a residency firmware above, or select a <code>.bin</code> file from this computer.');
  } else {
    loadItem({ name, url, repo, releasesUrl, localFile });
  }
}
