/**
 * Type declarations for Cocos Creator 3.8.x Editor API
 * These are provided by the runtime environment and don't need actual packages.
 */

declare const Editor: {
  Panel: {
    define(options: any): any;
    open(name: string): Promise<void>;
  };
  Message: {
    request(scope: string, method: string, ...args: any[]): Promise<any>;
    send(scope: string, method: string, ...args: any[]): void;
    broadcast(method: string, ...args: any[]): void;
  };
  Dialog: {
    save(options?: {
      title?: string;
      path?: string;
      filters?: Array<{ name: string; extensions: string[] }>;
    }): Promise<{ filePath: string } | null>;
  };
  Inspector: any;
  App: { path: string };
  I18n: any;
};

declare const cc: {
  _decorator: {
    ccclass(name: string): ClassDecorator;
    property(options: any): PropertyDecorator;
  };
  Component: {
    new (): any;
    prototype: any;
  };
  Node: {
    new (): any;
    prototype: any;
  };
  director: {
    getScene(): any;
  };
};

declare class Inspector {
  constructor(container: HTMLElement, info: any);
  dispatch(event: string, data: any): void;
}
