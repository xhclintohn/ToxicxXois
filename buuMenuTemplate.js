import { prepareWAMessageMedia } from '@whiskeysockets/baileys';

export function buuCtaUrlAndCopy({ ctaUrlDisplayText, ctaCopyDisplayText, urlAndCopyCode }) {
  return [
    { name: "cta_url", buttonParamsJson: JSON.stringify({ display_text: ctaUrlDisplayText, url: urlAndCopyCode }) },
    { name: "cta_copy", buttonParamsJson: JSON.stringify({ display_text: ctaCopyDisplayText, id: "copy_code", copy_code: urlAndCopyCode }) }
  ];
}

export const buuMenuCmd = (title) => [{ title: title, rows: [] }];
export const buuMenuSub = (title) => [{ title: title, rows: [] }];
export const buuMenuBtnName = (title, label, btnId, cmdInfo) => [{ title: title, highlight_label: label, rows: [{ title: btnId, description: cmdInfo, id: btnId }] }];
export const buuMenuSingleSelect = (title, sectionsArray) => ({ name: "single_select", buttonParamsJson: JSON.stringify({ title: title, sections: sectionsArray.flat() }) });

export async function sendBuuTemplateMenu(sock, jid, { body, footer, cards, quoted }) {
  const honneybuuModzClient = '🫟BUU CLIENT🫟';
  const buuCardImgDir = './buu.png';
  const hakaiDevXmetha = 'https://hakaidev-x-metha.org/';
  const buuCardImgUrl = hakaiDevXmetha + 'GermanBaileys/oderSo/buu-wa-baileys-v0.9.9.jpeg';
  const buuCardContext = {
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "120363190599598825@newsletter",
      serverMessageId: 246,
      newsletterName: honneybuuModzClient,
      contentType: 0
    }
  };

  const buuCards = await Promise.all(cards.map(async (c, index) => {
    const buuCardImages = index === 0 ? { url: buuCardImgDir } : { url: buuCardImgUrl };
    const media = await prepareWAMessageMedia({ image: buuCardImages }, { upload: sock.waUploadToServer });
    return {
      header: { subtitle: c.title, hasMediaAttachment: true, imageMessage: media.imageMessage },
      body: { text: `*${c.title}*\n${c.body}` },
      footer: { text: c.footer },
      nativeFlowMessage: { buttons: c.buttons },
      contextInfo: buuCardContext
    };
  }));

  return sock.relayMessage(jid, {
    interactiveMessage: {
      body: { text: body },
      footer: { text: footer },
      carouselMessage: { cards: buuCards },
      contextInfo: buuCardContext
    }
  }, { quoted });
}
