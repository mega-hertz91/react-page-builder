import React from 'react';

interface BlockThumbnailProps {
  children: React.ReactNode;
  desktopWidth?: number; // Исходная ширина макета (например, 1200px)
  thumbnailWidth?: number; // Ширина карточки в сайдбаре (например, 260px)
  aspectRatio?: number; // Соотношение сторон миниатюры (16 / 9)
}

export function BlockThumbnail({
  children,
  desktopWidth = 1200,
  thumbnailWidth = 340,
  aspectRatio = 16 / 9,
}: BlockThumbnailProps) {
  // Вычисляем коэффициент сжатия (260 / 1200 = 0.216)
  const scale = thumbnailWidth / desktopWidth;
  const thumbnailHeight = thumbnailWidth / aspectRatio;

  return (
    <div
      style={{
        width: `${thumbnailWidth}px`,
        height: `${thumbnailHeight}px`,
      }}
      // overflow-hidden обрежет лишнюю высоту длинного блока
      // pointer-events-none заблокирует клики по кнопкам/инпутам внутри превью
      className="relative overflow-hidden rounded border border-gray-200 bg-white select-none pointer-events-none"
    >
      <div
        style={{
          width: `${desktopWidth}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute top-0 left-0"
      >
        {children}
      </div>
    </div>
  );
}
