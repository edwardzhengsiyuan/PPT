from pathlib import Path

from PIL import Image


def compress_png(path: Path) -> None:
    img = Image.open(path)
    # 使用自适应调色板 + 最大压缩等级，尽量减小体积
    if img.mode not in ("P", "L"):
        img = img.convert("P", palette=Image.ADAPTIVE)
    img.save(path, format="PNG", optimize=True, compress_level=9)


def main() -> None:
    files = ["1.png", "2.png", "3.png", "4.png"]
    for name in files:
        p = Path(name)
        if not p.exists():
            continue
        compress_png(p)


if __name__ == "__main__":
    main()

