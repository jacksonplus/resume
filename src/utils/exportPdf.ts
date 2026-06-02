import html2pdf from 'html2pdf.js'

/** 等待克隆节点内的图片加载，避免导出空白或错位 */
function waitForImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll('img'))
  if (images.length === 0) return Promise.resolve()

  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) resolve()
          else {
            img.addEventListener('load', () => resolve(), { once: true })
            img.addEventListener('error', () => resolve(), { once: true })
          }
        }),
    ),
  ).then(() => undefined)
}

/** 离屏克隆预览 DOM，去掉仅用于屏幕展示的 A4 最小高度，避免多出空白页 */
function createExportElement(source: HTMLElement): {
  root: HTMLElement
  cleanup: () => void
} {
  const wrapper = document.createElement('div')
  wrapper.className = 'pdf-export-wrapper'

  const clone = source.cloneNode(true) as HTMLElement
  clone.classList.add('pdf-export-clone')
  wrapper.appendChild(clone)
  document.body.appendChild(wrapper)

  return {
    root: clone,
    cleanup: () => wrapper.remove(),
  }
}

export async function exportToPdf(element: HTMLElement, filename: string) {
  const { root, cleanup } = createExportElement(element)

  try {
    await waitForImages(root)
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
    })

    const options = {
      // 预览已按 210mm 排版，零边距与画布一致，避免 297mm 最小高度 + 边距挤出空白第二页
      margin: [0, 0, 0, 0] as [number, number, number, number],
      filename,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
        scrollX: 0,
        scrollY: 0,
        backgroundColor: '#ffffff',
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
      pagebreak: { mode: ['css', 'legacy'] as const },
    }

    await html2pdf().set(options).from(root).save()
  } finally {
    cleanup()
  }
}
