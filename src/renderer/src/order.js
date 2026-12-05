// The order images are shown in the Browse grid: folders in the folder list's order,
// each folder's images by path in natural (locale) order. The arrow keys, the slideshow
// and the counters follow the same order, so → always goes to the next thumbnail.

const collator = new Intl.Collator()

// Indexes into `images`, in display order
export function displayOrder(images, folders) {
  const folderOrder = new Map((folders ?? []).map((f, i) => [f.path, i]))
  const rank = (img) => folderOrder.get(img.folder) ?? 999
  return images
    .map((_, i) => i)
    .sort((a, b) => rank(images[a]) - rank(images[b]) || collator.compare(images[a].path, images[b].path))
}
