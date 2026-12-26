'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SlideUnlockProps {
  unlocked: boolean;
  onUnlock: () => void;
  className?: string;
}

/**
 * 滑动解锁控件：拖动蓝色滑块至轨道右侧完成验证，同时支持键盘 Enter / 空格操作
 */
export function SlideUnlock({ unlocked, onUnlock, className }: SlideUnlockProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const handleWidth = 88;
  const [offset, setOffset] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef<{ startX: number; max: number; pointerId: number } | null>(null);

  React.useEffect(() => {
    if (!unlocked) setOffset(0);
  }, [unlocked]);

  const getMaxOffset = () => {
    const track = trackRef.current;
    if (!track) return 0;
    return Math.max(0, track.clientWidth - handleWidth);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (unlocked) return;
    event.preventDefault();
    dragRef.current = {
      startX: event.clientX,
      max: getMaxOffset(),
      pointerId: event.pointerId,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || unlocked) return;
    const next = Math.min(drag.max, Math.max(0, event.clientX - drag.startX));
    setOffset(next);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const finalOffset = Math.min(drag.max, Math.max(0, event.clientX - drag.startX));
    if (event.currentTarget.hasPointerCapture(drag.pointerId)) {
      event.currentTarget.releasePointerCapture(drag.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
    if (drag.max > 0 && finalOffset >= drag.max * 0.82) {
      setOffset(drag.max);
      onUnlock();
    } else {
      setOffset(0);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (unlocked) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOffset(getMaxOffset());
      onUnlock();
    }
  };

  return (
    <div
      ref={trackRef}
      className={cn(
        'relative h-9 w-full overflow-hidden rounded-[4px] select-none transition-colors',
        unlocked ? 'bg-[#e8f0ff]' : 'bg-[#f2f3f5]',
        className
      )}
      aria-label={unlocked ? '滑动验证已通过' : '向右滑动解锁'}
    >
      {unlocked && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center pl-9 text-xs font-medium text-[#2f70f0]">
          滑动验证成功
        </span>
      )}
      {!unlocked && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center pl-16 text-xs text-neutral-400">
          向右滑动解锁
        </span>
      )}
      <div
        role="button"
        tabIndex={unlocked ? -1 : 0}
        aria-label={unlocked ? '已解锁' : '按住并向右滑动'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
        style={{ transform: `translateX(${offset}px)`, width: handleWidth }}
        className={cn(
          'absolute inset-y-0 left-0 flex items-center justify-center gap-1 rounded-[4px] text-xs font-medium text-white outline-none',
          unlocked ? 'bg-[#2f70f0]' : dragging ? 'cursor-grabbing bg-[#285fd0]' : 'cursor-grab bg-[#2f70f0]',
          'focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1'
        )}
      >
        {unlocked ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>已验证</span>
          </>
        ) : (
          <span>滑动 -&gt;</span>
        )}
      </div>
    </div>
  );
}
