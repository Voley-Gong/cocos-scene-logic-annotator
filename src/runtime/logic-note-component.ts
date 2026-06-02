/**
 * LogicNote - Runtime Component
 * 
 * A custom component that can be attached to any scene node
 * to annotate it with logic descriptions, implementation notes,
 * and development reminders for AI-assisted coding.
 * 
 * This file is intended to be used as a reference/component in Cocos Creator.
 * In the actual Cocos Creator environment, the decorators will work correctly.
 * For the TypeScript compilation of the extension (which runs in the editor process),
 * we just need this as a declaration.
 */

// This file is a reference component definition.
// In Cocos Creator, create this as a component script in your project's assets.
// The editor extension accesses LogicNote data through the scene script at runtime.

/* Usage in Cocos Creator project:
import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LogicNote')
export class LogicNote extends Component {
  @property({ tooltip: '节点用途描述', multiline: true })
  description: string = '';

  @property({ tooltip: '实现逻辑说明', multiline: true })
  logic: string = '';

  @property({ tooltip: '注意事项/开发备注', multiline: true })
  notes: string = '';

  @property({ tooltip: '优先级 (1-5)', min: 1, max: 5, step: 1 })
  priority: number = 3;
}
*/

// Export an empty placeholder for the build
export {};
