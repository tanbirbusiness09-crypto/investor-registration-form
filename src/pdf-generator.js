/**
 * KH DREAM SERVICES LTD — Official Investor Registration Form
 * Exact Vector PDF & Live A4 Canvas Renderer
 * Coordinates derived directly from the official ReportLab PDF specification (595.28 x 841.89 pt)
 */

(function () {
  const PAGE_W = 595.2756;
  const PAGE_H = 841.8898;

  // Helper to convert PDF bottom-left Y coordinate to top-left Y coordinate
  const Y = (yPdf) => PAGE_H - yPdf;
  const RY = (yPdf, h) => PAGE_H - (yPdf + h);

  // Official Brand Colors from PDF Stream
  const COLORS = {
    navy: [40, 45, 120],        // #282D78 (.156863 .176471 .470588)
    red: [236, 31, 39],         // #EC1F27 (.92549 .121569 .152941)
    labelBlue: [20, 42, 92],    // #142A5C (.078431 .164706 .360784)
    inputText: [11, 18, 32],    // #0B1220 Crisp dark ink for filled values
    secBg: [242, 245, 251],     // #F2F5FB (.94902 .960784 .984314)
    invBg: [250, 251, 254],     // #FAFBFE (.980392 .984314 .996078)
    lineGray: [199, 209, 224],  // #C7D1E0 (.780392 .819608 .878431)
    subGray: [102, 117, 139],   // #66758B (.4 .458824 .545098)
    white: [255, 255, 255]
  };

  function drawHeaderAndFooterPDF(doc, logoDataUri) {
    // 1. Top Navy Strip
    doc.setFillColor(...COLORS.navy);
    doc.rect(0, RY(832.8898, 9), PAGE_W, 9, 'F');

    // 2. Left Logo (x=44, y_pdf=734.4018, w=252, h=81.9759)
    if (logoDataUri) {
      try {
        doc.addImage(logoDataUri, 'PNG', 44, RY(734.4018, 81.9759), 252, 81.9759);
      } catch (e) {
        console.warn('Logo embed warning:', e);
      }
    }

    // 3. Right Header Navy Box (x=348.2756, y_pdf=739.8898, w=203, h=68, r=5)
    doc.setFillColor(...COLORS.navy);
    doc.roundedRect(348.2756, RY(739.8898, 68), 203, 68, 5, 5, 'F');

    // Red Left Accent Strip on Right Header Box (x=348.2756, y_pdf=739.8898, w=5, h=68)
    doc.setFillColor(...COLORS.red);
    doc.rect(348.2756, RY(739.8898, 68), 5, 68, 'F');

    // Right Header Box Text
    doc.setTextColor(...COLORS.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.text('KH DREAM SERVICES LTD', 367.2756, Y(781.8898));

    doc.setFontSize(6.9);
    doc.text('BUSINESS SETUP & INVESTOR SERVICES', 367.2756, Y(766.8898));

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('OLAYA, RIYADH, SAUDI ARABIA', 367.2756, Y(753.8898));

    // 4. Red Horizontal Divider Line (y_pdf=712, h=3)
    doc.setFillColor(...COLORS.red);
    doc.rect(0, RY(712, 3), PAGE_W, 3, 'F');

    // 5. Bottom Footer Bar (h=61)
    doc.setFillColor(...COLORS.navy);
    doc.rect(0, RY(0, 61), PAGE_W, 61, 'F');

    doc.setFillColor(...COLORS.red);
    doc.rect(0, RY(0, 61), 175, 61, 'F');

    // Footer Left Text
    doc.setTextColor(...COLORS.white);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('info@khdreamservices.com', 44, Y(35));

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.text('www.khdreamservices.com', 44, Y(21));

    // Footer Right Text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.text('+966 57 303 0940', 450.1506, Y(35));

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.text('Riyadh, Kingdom of Saudi Arabia', 437.8623, Y(20));
  }

  function drawSectionBannerPDF(doc, yPdfBottom, titleText) {
    // Banner background (x=44, y=yPdfBottom, w=507.2756, h=24, r=5)
    doc.setFillColor(...COLORS.secBg);
    doc.roundedRect(44, RY(yPdfBottom, 24), 507.2756, 24, 5, 5, 'F');

    // Left Navy Pill Bar (x=44, y=yPdfBottom, w=3.5, h=24, r=1)
    doc.setFillColor(...COLORS.navy);
    doc.roundedRect(44, RY(yPdfBottom, 24), 3.5, 24, 1, 1, 'F');

    // Section Title
    doc.setTextColor(...COLORS.navy);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(titleText, 57, Y(yPdfBottom + 8));
  }

  function drawLinePDF(doc, x1, yPdf, x2) {
    doc.setDrawColor(...COLORS.lineGray);
    doc.setLineWidth(0.7);
    doc.line(x1, Y(yPdf), x2, Y(yPdf));
  }

  function drawCheckboxPDF(doc, x, yPdf, checked) {
    const yTop = RY(yPdf, 10);
    doc.setDrawColor(...COLORS.navy);
    doc.setFillColor(...COLORS.white);
    doc.setLineWidth(1);
    doc.rect(x, yTop, 10, 10, 'FD');

    if (checked) {
      // Draw crisp vector checkmark inside checkbox
      doc.setDrawColor(...COLORS.navy);
      doc.setLineWidth(1.6);
      doc.line(x + 2, yTop + 5.2, x + 4.2, yTop + 7.8);
      doc.line(x + 4.2, yTop + 7.8, x + 8.3, yTop + 2.3);
    }
  }

  function drawInvestorBlockPDF(doc, yTopPdf, investorIndex, invData) {
    const cardHeight = 121;
    const yBottomPdf = yTopPdf - cardHeight;
    doc.setFillColor(...COLORS.invBg);
    doc.roundedRect(51, RY(yBottomPdf, cardHeight), 493.2756, cardHeight, 7, 7, 'F');
    doc.setTextColor(...COLORS.navy);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`Shareholder ${investorIndex}`, 63, Y(yTopPdf - 18));
    doc.setTextColor(...COLORS.labelBlue);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.text('Full Name:', 61, Y(yTopPdf - 39));
    drawLinePDF(doc, 152, yTopPdf - 44, 538.2756);
    doc.setFontSize(7.8);
    doc.text('Iqama / Passport No.:', 61, Y(yTopPdf - 62));
    drawLinePDF(doc, 170, yTopPdf - 67, 407);
    doc.text('Share %:', 423, Y(yTopPdf - 62));
    drawLinePDF(doc, 479, yTopPdf - 67, 536.2756);
    doc.text('Nationality:', 61, Y(yTopPdf - 85));
    drawLinePDF(doc, 116, yTopPdf - 90, 270);
    doc.text('Passport Expiry:', 286, Y(yTopPdf - 85));
    drawLinePDF(doc, 357, yTopPdf - 90, 538.2756);
    doc.text('Email:', 61, Y(yTopPdf - 108));
    drawLinePDF(doc, 91, yTopPdf - 113, 300);
    doc.text('Phone / WhatsApp:', 315, Y(yTopPdf - 108));
    drawLinePDF(doc, 401, yTopPdf - 113, 538.2756);
    if (invData) {
      doc.setTextColor(...COLORS.inputText);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.4);
      if (invData.fullName) doc.text(String(invData.fullName).slice(0, 60), 156, Y(yTopPdf - 40));
      if (invData.iqama) doc.text(String(invData.iqama).slice(0, 36), 174, Y(yTopPdf - 63));
      if (invData.share !== undefined && invData.share !== '') {
        const shareStr = String(invData.share).includes('%') ? String(invData.share) : `${invData.share}%`;
        doc.setFont('helvetica', 'bold');
        doc.text(shareStr, 483, Y(yTopPdf - 63));
        doc.setFont('helvetica', 'normal');
      }
      if (invData.nationality) doc.text(String(invData.nationality).slice(0, 28), 120, Y(yTopPdf - 86));
      if (invData.passportExpiry) doc.text(String(invData.passportExpiry).slice(0, 24), 361, Y(yTopPdf - 86));
      if (invData.email) doc.text(String(invData.email).slice(0, 36), 95, Y(yTopPdf - 109));
      if (invData.phone) doc.text(String(invData.phone).slice(0, 34), 405, Y(yTopPdf - 109));
    }
  }

  function drawSignatureFooterPDF(doc, formData) {
    // Note line
    doc.setTextColor(...COLORS.subGray);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.text('If there are two investors, their ownership shares must total 100%.', 51, Y(107));

    // Separator line above signature
    drawLinePDF(doc, 44, 96, 551.2756);

    // Applicant Signature & Date
    doc.setTextColor(...COLORS.labelBlue);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.text('Applicant Signature:', 49, Y(80));
    drawLinePDF(doc, 161, 78, 365);

    doc.text('Date:', 426.2756, Y(80));
    drawLinePDF(doc, 462.2756, 72, 551.2756);

    // Render Signature Image or Typed Signature
    if (formData.signatureDataUrl) {
      try {
        doc.addImage(formData.signatureDataUrl, 'PNG', 165, RY(76, 26), 140, 26);
      } catch (e) {
        console.warn('Signature image error:', e);
      }
    } else if (formData.signatureTyped) {
      doc.setTextColor(...COLORS.navy);
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(13);
      doc.text(String(formData.signatureTyped), 170, Y(81));
    }

    // Render Date
    if (formData.date) {
      doc.setTextColor(...COLORS.inputText);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(String(formData.date), 466, Y(76));
    }
  }

  /**
   * Pure-JS fallback PDF generator from Canvas (in case CDN is offline)
   */
  function buildFallbackPDFFromCanvas(canvas) {
    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.95);
    const base64 = jpegDataUrl.split(',')[1];
    const binStr = atob(base64);
    const imgBytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) imgBytes[i] = binStr.charCodeAt(i);

    const w = canvas.width;
    const h = canvas.height;
    const chunks = [];
    const offsets = [];
    let length = 0;

    function pushStr(s) {
      const arr = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) arr[i] = s.charCodeAt(i);
      chunks.push(arr);
      length += arr.length;
    }
    function pushBytes(b) {
      chunks.push(b);
      length += b.length;
    }
    function startObj(id) {
      offsets[id] = length;
      pushStr(`${id} 0 obj\n`);
    }
    function endObj() {
      pushStr(`\nendobj\n`);
    }

    pushStr(`%PDF-1.4\n`);
    startObj(1);
    pushStr(`<< /Type /Catalog /Pages 2 0 R >>`);
    endObj();

    startObj(2);
    pushStr(`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`);
    endObj();

    const contentStream = `q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n`;
    startObj(3);
    pushStr(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    endObj();

    startObj(4);
    pushStr(`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`);
    pushBytes(imgBytes);
    pushStr(`\nendstream`);
    endObj();

    startObj(5);
    pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`);
    endObj();

    const xrefOffset = length;
    pushStr(`xref\n0 6\n0000000000 65535 f \n`);
    for (let i = 1; i <= 5; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ` 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

    const blob = new Blob(chunks, { type: 'application/pdf' });
    return {
      save: function (filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 500);
      },
      output: function (type) {
        if (type === 'blob') return blob;
        if (type === 'dataurlstring') return URL.createObjectURL(blob);
        return blob;
      }
    };
  }

  /**
   * Builds and returns a jsPDF document instance for the given formData
   */
  function generateInvestorPDFDoc(formData, fallbackCanvas) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      return buildFallbackPDFFromCanvas(fallbackCanvas || document.getElementById('livePreviewCanvas'));
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4'
    });

    const logoUri = window.KH_LOGO_DATA_URI || null;

    // --- PAGE 1 ---
    drawHeaderAndFooterPDF(doc, logoUri);

    // Main Form Title & Subtitle
    doc.setTextColor(...COLORS.navy);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('INVESTOR REGISTRATION FORM', 168.2938, Y(685));

    doc.setTextColor(...COLORS.subGray);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Client Information & Proposed Company Registration', 203.6018, Y(673));

    // --- 01 PROPOSED COMPANY NAMES (5 OPTIONS) ---
    drawSectionBannerPDF(doc, 630, '01  PROPOSED COMPANY NAMES (5 OPTIONS)');

    const nameYPositions = [
      { labelY: 612, lineY: 605 },
      { labelY: 589, lineY: 582 },
      { labelY: 566, lineY: 559 },
      { labelY: 543, lineY: 536 },
      { labelY: 520, lineY: 513 }
    ];

    nameYPositions.forEach((pos, idx) => {
      doc.setTextColor(...COLORS.labelBlue);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.text(`${idx + 1}.`, 55, Y(pos.labelY));
      drawLinePDF(doc, 74, pos.lineY, 538.2756);

      const val = formData.companyNames && formData.companyNames[idx];
      if (val && val.trim()) {
        doc.setTextColor(...COLORS.inputText);
        doc.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
        doc.setFontSize(9.5);
        doc.text(val.trim().slice(0, 75), 80, Y(pos.lineY + 4));
      }
    });

    // --- 02 PRIMARY APPLICANT DETAILS ---
    drawSectionBannerPDF(doc, 454, '02  PRIMARY APPLICANT DETAILS');

    const applicantFields = [
      { label: 'Iqama Number:', labelY: 443, lineY: 438, lineX: 205, val: formData.primary?.iqama },
      { label: 'Email Address:', labelY: 417, lineY: 412, lineX: 205, val: formData.primary?.email },
      { label: 'Phone / WhatsApp:', labelY: 391, lineY: 386, lineX: 205, val: formData.primary?.phone },
      { label: 'Company Location (City / District):', labelY: 365, lineY: 360, lineX: 245, val: formData.primary?.location }
    ];

    applicantFields.forEach((f) => {
      doc.setTextColor(...COLORS.labelBlue);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.4);
      doc.text(f.label, 48, Y(f.labelY));
      drawLinePDF(doc, f.lineX, f.lineY, 551.2756);

      if (f.val && String(f.val).trim()) {
        doc.setTextColor(...COLORS.inputText);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.text(String(f.val).trim().slice(0, 62), f.lineX + 4, Y(f.lineY + 4));
      }
    });

    // Clickable office map link below the city/district field.
    const officeMapLink = String(formData.primary?.officeMapLink || '').trim();
    if (/^https?:\/\//i.test(officeMapLink)) {
      doc.setTextColor(...COLORS.labelBlue);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.text('Office Location Link:', 48, Y(346));
      drawLinePDF(doc, 145, 341, 551.2756);
      doc.setTextColor(...COLORS.navy);
      doc.text('Open Google Maps', 149, Y(342));
      doc.link(145, Y(350), 406, 12, { url: officeMapLink });
    }

    // Business Activity (2 lines: 319 and 294)
    doc.setTextColor(...COLORS.labelBlue);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.text('Business Activity:', 48, Y(324));
    drawLinePDF(doc, 205, 319, 551.2756);
    drawLinePDF(doc, 205, 294, 551.2756);

    if (formData.primary?.activity && formData.primary.activity.trim()) {
      doc.setTextColor(...COLORS.inputText);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      const splitActivity = doc.splitTextToSize(formData.primary.activity.trim(), 340);
      if (splitActivity[0]) {
        doc.text(splitActivity[0], 209, Y(323));
      }
      if (splitActivity[1]) {
        const secondLine = splitActivity.slice(1).join(' ').slice(0, 75);
        doc.text(secondLine, 209, Y(298));
      }
    }

    // --- 03 SHAREHOLDER DETAILS ---
    drawSectionBannerPDF(doc, 273, '03  SHAREHOLDER DETAILS');

    doc.setTextColor(...COLORS.labelBlue);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.text('Number of Shareholders:', 50, Y(260));

    const isSingleInvestor = formData.investorCountMode === '1';
    drawCheckboxPDF(doc, 211.5, 256.5, isSingleInvestor);
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.labelBlue);
    doc.text('1 Shareholder', 228, Y(257));

    drawCheckboxPDF(doc, 321.5, 256.5, !isSingleInvestor);
    doc.text('Other', 338, Y(257));
    if (!isSingleInvestor && formData.investors && formData.investors.length > 1) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.navy);
      doc.text(`(${formData.investors.length} Shareholders)`, 366, Y(257));
    }

    // Investor 1 Block on Page 1
    const firstInvestor = (formData.investors && formData.investors[0]) || {};
    drawInvestorBlockPDF(doc, 241, 1, firstInvestor);

    // Signature & Date on Page 1
    drawSignatureFooterPDF(doc, formData);

    // --- ADDITIONAL INVESTORS (PAGE 2+) IF MORE THAN 1 INVESTOR ---
    const extraInvestors = (!isSingleInvestor && formData.investors && formData.investors.length > 1)
      ? formData.investors.slice(1)
      : [];

    if (extraInvestors.length > 0) {
      // Group additional investors up to 3 per continuation page
      for (let i = 0; i < extraInvestors.length; i += 3) {
        doc.addPage('a4', 'portrait');
        drawHeaderAndFooterPDF(doc, logoUri);

        doc.setTextColor(...COLORS.navy);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('INVESTOR REGISTRATION FORM (CONTINUED)', 142, Y(685));

        doc.setTextColor(...COLORS.subGray);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.text('Additional Investor / Shareholder Details', 222, Y(673));

        drawSectionBannerPDF(doc, 630, '03  ADDITIONAL SHAREHOLDER DETAILS');

        const chunk = extraInvestors.slice(i, i + 3);
        const topPositions = [615, 475, 335];
        chunk.forEach((inv, idx) => {
          drawInvestorBlockPDF(doc, topPositions[idx], i + idx + 2, inv);
        });

        drawSignatureFooterPDF(doc, formData);
      }
    }

    return doc;
  }

  /**
   * Renders a live visual replica of Page 1 onto an HTML5 Canvas element
   */
  function renderLivePreviewCanvas(canvas, formData, logoImgElement) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const scale = 2; // Retina crisp rendering
    canvas.width = Math.round(PAGE_W * scale);
    canvas.height = Math.round(PAGE_H * scale);

    ctx.save();
    ctx.scale(scale, scale);

    // White A4 Paper background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);

    // Helper for rounded rect on Canvas
    function roundRect(x, y, w, h, r, fillHex) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fillStyle = fillHex;
      ctx.fill();
    }

    function drawLine(x1, yPdf, x2) {
      ctx.beginPath();
      ctx.moveTo(x1, Y(yPdf));
      ctx.lineTo(x2, Y(yPdf));
      ctx.strokeStyle = '#C7D1E0';
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }

    // 1. Top Navy Bar
    ctx.fillStyle = '#282D78';
    ctx.fillRect(0, RY(832.8898, 9), PAGE_W, 9);

    // 2. Left Logo
    if (logoImgElement && logoImgElement.complete && logoImgElement.naturalWidth > 0) {
      ctx.drawImage(logoImgElement, 44, RY(734.4018, 81.9759), 252, 81.9759);
    }

    // 3. Right Header Box
    roundRect(348.2756, RY(739.8898, 68), 203, 68, 5, '#282D78');
    ctx.fillStyle = '#EC1F27';
    ctx.fillRect(348.2756, RY(739.8898, 68), 5, 68);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 10.2px Helvetica, Arial, sans-serif';
    ctx.fillText('KH DREAM SERVICES LTD', 367.2756, Y(781.8898));
    ctx.font = 'bold 6.9px Helvetica, Arial, sans-serif';
    ctx.fillText('BUSINESS SETUP & INVESTOR SERVICES', 367.2756, Y(766.8898));
    ctx.font = '7px Helvetica, Arial, sans-serif';
    ctx.fillText('OLAYA, RIYADH, SAUDI ARABIA', 367.2756, Y(753.8898));

    // 4. Red Horizontal Divider
    ctx.fillStyle = '#EC1F27';
    ctx.fillRect(0, RY(712, 3), PAGE_W, 3);

    // 5. Title & Subtitle
    ctx.fillStyle = '#282D78';
    ctx.font = 'bold 16px Helvetica, Arial, sans-serif';
    ctx.fillText('INVESTOR REGISTRATION FORM', 168.2938, Y(685));

    ctx.fillStyle = '#66758B';
    ctx.font = '8px Helvetica, Arial, sans-serif';
    ctx.fillText('Client Information & Proposed Company Registration', 203.6018, Y(673));

    // Section Banner Helper
    function drawBanner(yPdfBottom, title) {
      roundRect(44, RY(yPdfBottom, 24), 507.2756, 24, 5, '#F2F5FB');
      roundRect(44, RY(yPdfBottom, 24), 3.5, 24, 1, '#282D78');
      ctx.fillStyle = '#282D78';
      ctx.font = 'bold 9px Helvetica, Arial, sans-serif';
      ctx.fillText(title, 57, Y(yPdfBottom + 8));
    }

    // Section 01
    drawBanner(630, '01  PROPOSED COMPANY NAMES (5 OPTIONS)');
    const nameYPositions = [
      { labelY: 612, lineY: 605 },
      { labelY: 589, lineY: 582 },
      { labelY: 566, lineY: 559 },
      { labelY: 543, lineY: 536 },
      { labelY: 520, lineY: 513 }
    ];
    nameYPositions.forEach((pos, idx) => {
      ctx.fillStyle = '#142A5C';
      ctx.font = '8.6px Helvetica, Arial, sans-serif';
      ctx.fillText(`${idx + 1}.`, 55, Y(pos.labelY));
      drawLine(74, pos.lineY, 538.2756);
      const val = formData.companyNames && formData.companyNames[idx];
      if (val && val.trim()) {
        ctx.fillStyle = '#0B1220';
        ctx.font = `${idx === 0 ? 'bold ' : ''}9.5px Helvetica, Arial, sans-serif`;
        ctx.fillText(val.trim().slice(0, 68), 80, Y(pos.lineY + 4));
      }
    });

    // Section 02
    drawBanner(454, '02  PRIMARY APPLICANT DETAILS');
    const applicantFields = [
      { label: 'Iqama Number:', labelY: 443, lineY: 438, lineX: 205, val: formData.primary?.iqama },
      { label: 'Email Address:', labelY: 417, lineY: 412, lineX: 205, val: formData.primary?.email },
      { label: 'Phone / WhatsApp:', labelY: 391, lineY: 386, lineX: 205, val: formData.primary?.phone },
      { label: 'Company Location (City / District):', labelY: 365, lineY: 360, lineX: 245, val: formData.primary?.location }
    ];
    applicantFields.forEach((f) => {
      ctx.fillStyle = '#142A5C';
      ctx.font = '8.4px Helvetica, Arial, sans-serif';
      ctx.fillText(f.label, 48, Y(f.labelY));
      drawLine(f.lineX, f.lineY, 551.2756);
      if (f.val && String(f.val).trim()) {
        ctx.fillStyle = '#0B1220';
        ctx.font = '9.5px Helvetica, Arial, sans-serif';
        ctx.fillText(String(f.val).trim().slice(0, 56), f.lineX + 4, Y(f.lineY + 4));
      }
    });

    ctx.fillStyle = '#142A5C';
    ctx.font = '8.4px Helvetica, Arial, sans-serif';
    ctx.fillText('Business Activity:', 48, Y(339));
    drawLine(205, 334, 551.2756);
    drawLine(205, 309, 551.2756);
    if (formData.primary?.activity && formData.primary.activity.trim()) {
      const act = formData.primary.activity.trim();
      ctx.fillStyle = '#0B1220';
      ctx.font = '9px Helvetica, Arial, sans-serif';
      ctx.fillText(act.slice(0, 58), 209, Y(338));
      if (act.length > 58) {
        ctx.fillText(act.slice(58, 116), 209, Y(313));
      }
    }

    // Section 03
    drawBanner(273, '03  SHAREHOLDER DETAILS');
    ctx.fillStyle = '#142A5C';
    ctx.font = '8.6px Helvetica, Arial, sans-serif';
    ctx.fillText('Number of Shareholders:', 50, Y(260));

    function drawCheck(x, yPdf, checked) {
      const yTop = RY(yPdf, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, yTop, 10, 10);
      ctx.strokeStyle = '#282D78';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, yTop, 10, 10);
      if (checked) {
        ctx.beginPath();
        ctx.moveTo(x + 2, yTop + 5.2);
        ctx.lineTo(x + 4.2, yTop + 7.8);
        ctx.lineTo(x + 8.3, yTop + 2.3);
        ctx.strokeStyle = '#282D78';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    const isSingle = formData.investorCountMode === '1';
    drawCheck(211.5, 256.5, isSingle);
    ctx.fillStyle = '#142A5C';
    ctx.font = '8.5px Helvetica, Arial, sans-serif';
    ctx.fillText('1 Shareholder', 228, Y(257));

    drawCheck(321.5, 256.5, !isSingle);
    ctx.fillStyle = '#142A5C';
    ctx.fillText('Other', 338, Y(257));
    if (!isSingle && formData.investors && formData.investors.length > 1) {
      ctx.fillStyle = '#282D78';
      ctx.font = 'bold 8px Helvetica, Arial, sans-serif';
      ctx.fillText(`(${formData.investors.length} Shareholders — Page 2 attached)`, 366, Y(257));
    }

    // Investor 1 Box
    roundRect(51, RY(120, 121), 493.2756, 121, 7, '#FAFBFE');
    ctx.fillStyle = '#282D78';
    ctx.font = 'bold 9px Helvetica, Arial, sans-serif';
    ctx.fillText('Shareholder 1', 63, Y(223));

    ctx.fillStyle = '#142A5C';
    ctx.font = '8.4px Helvetica, Arial, sans-serif';
    ctx.fillText('Full Name:', 61, Y(200));
    drawLine(152, 195, 538.2756);

    ctx.font = '8px Helvetica, Arial, sans-serif';
    ctx.fillText('Iqama / ID No.:', 61, Y(174));
    drawLine(170, 168, 407);

    ctx.fillText('Share %:', 423, Y(174));
    drawLine(479, 168, 536.2756);

    ctx.font = '8.4px Helvetica, Arial, sans-serif';
    ctx.fillText('Email Address:', 61, Y(148));
    drawLine(171, 143, 538.2756);

    ctx.fillText('Phone / WhatsApp:', 61, Y(126));
    drawLine(194, 121, 538.2756);

    const inv1 = (formData.investors && formData.investors[0]) || {};
    ctx.fillStyle = '#0B1220';
    if (inv1.fullName) {
      ctx.font = 'bold 9.5px Helvetica, Arial, sans-serif';
      ctx.fillText(String(inv1.fullName).slice(0, 56), 156, Y(199));
    }
    ctx.font = '9.2px Helvetica, Arial, sans-serif';
    if (inv1.iqama) {
      ctx.fillText(String(inv1.iqama).slice(0, 34), 174, Y(172));
    }
    if (inv1.share !== undefined && inv1.share !== '') {
      const s = String(inv1.share).includes('%') ? String(inv1.share) : `${inv1.share}%`;
      ctx.font = 'bold 9.2px Helvetica, Arial, sans-serif';
      ctx.fillText(s, 483, Y(172));
      ctx.font = '9.2px Helvetica, Arial, sans-serif';
    }
    if (inv1.email) {
      ctx.fillText(String(inv1.email).slice(0, 54), 175, Y(147));
    }
    if (inv1.phone) {
      ctx.fillText(String(inv1.phone).slice(0, 48), 198, Y(125));
    }

    // Note & Signature
    ctx.fillStyle = '#66758B';
    ctx.font = 'italic 7.5px Helvetica, Arial, sans-serif';
    ctx.fillText('If there are two investors, their ownership shares must total 100%.', 51, Y(107));
    drawLine(44, 96, 551.2756);

    ctx.fillStyle = '#142A5C';
    ctx.font = '8.2px Helvetica, Arial, sans-serif';
    ctx.fillText('Applicant Signature:', 49, Y(80));
    drawLine(161, 78, 365);

    ctx.fillText('Date:', 426.2756, Y(80));
    drawLine(462.2756, 72, 551.2756);

    if (formData.signatureCanvas && !formData.isSignatureEmpty) {
      ctx.drawImage(formData.signatureCanvas, 165, RY(76, 26), 140, 26);
    } else if (formData.signatureTyped) {
      ctx.fillStyle = '#282D78';
      ctx.font = 'italic bold 14px Georgia, serif';
      ctx.fillText(String(formData.signatureTyped), 170, Y(81));
    }

    if (formData.date) {
      ctx.fillStyle = '#0B1220';
      ctx.font = '9px Helvetica, Arial, sans-serif';
      ctx.fillText(String(formData.date), 466, Y(76));
    }

    // Bottom Footer Bar
    ctx.fillStyle = '#282D78';
    ctx.fillRect(0, RY(0, 61), PAGE_W, 61);
    ctx.fillStyle = '#EC1F27';
    ctx.fillRect(0, RY(0, 61), 175, 61);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 8px Helvetica, Arial, sans-serif';
    ctx.fillText('info@khdreamservices.com', 44, Y(35));
    ctx.font = '7.7px Helvetica, Arial, sans-serif';
    ctx.fillText('www.khdreamservices.com', 44, Y(21));

    ctx.font = 'bold 12.5px Helvetica, Arial, sans-serif';
    ctx.fillText('+966 57 303 0940', 450.1506, Y(35));
    ctx.font = '7.7px Helvetica, Arial, sans-serif';
    ctx.fillText('Riyadh, Kingdom of Saudi Arabia', 437.8623, Y(20));

    ctx.restore();
  }

  window.KHInvestorPDF = {
    generateInvestorPDFDoc,
    renderLivePreviewCanvas
  };
})();
