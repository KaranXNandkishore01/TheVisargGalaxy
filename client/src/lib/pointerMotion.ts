import { motionValue, type MotionValue } from 'framer-motion';

export const sharedPointerX = motionValue(0.5);
export const sharedPointerY = motionValue(0.5);

let listenerAttached = false;
let subscriberCount = 0;

function onPointerMove(e: PointerEvent) {
  if (window.innerWidth === 0 || window.innerHeight === 0) return;
  sharedPointerX.set(e.clientX / window.innerWidth);
  sharedPointerY.set(e.clientY / window.innerHeight);
}

export function subscribeSharedPointer(): {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  unsubscribe: () => void;
} {
  subscriberCount += 1;
  if (!listenerAttached && typeof window !== 'undefined') {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    listenerAttached = true;
  }

  return {
    pointerX: sharedPointerX,
    pointerY: sharedPointerY,
    unsubscribe: () => {
      subscriberCount = Math.max(0, subscriberCount - 1);
      if (subscriberCount === 0 && listenerAttached) {
        window.removeEventListener('pointermove', onPointerMove);
        listenerAttached = false;
      }
    },
  };
}
