declare module "locomotive-scroll" {
  export type LocomotiveScrollOptions = {
    el: HTMLElement;
    smooth?: boolean;
    lerp?: number;
    smartphone?: { smooth?: boolean };
    tablet?: { smooth?: boolean };
  };

  export default class LocomotiveScroll {
    constructor(options: LocomotiveScrollOptions);

    on(
      event: "scroll" | string,
      cb: (args?: unknown) => void,
    ): void;

    update(): void;

    scrollTo(
      target: number | string | HTMLElement,
      options?: { duration?: number; disableLerp?: boolean },
    ): void;

    destroy(): void;

    scroll: {
      instance: {
        scroll: { x: number; y: number };
      };
    };
  }
}
