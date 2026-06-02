/**
 * Custom Inspector for LogicNote Component
 * 
 * 使用最简单的自动渲染模式：ui-prop type="dump"
 * Cocos Creator 会自动处理数据绑定和提交
 */

'use strict';

export const template = `
<!-- 使用 ui-prop type="dump" 自动渲染 -->
<ui-prop type="dump" class="description-dump"></ui-prop>
<ui-prop type="dump" class="logic-dump"></ui-prop>
<ui-prop type="dump" class="notes-dump"></ui-prop>
<ui-prop type="dump" class="priority-dump"></ui-prop>
`;

export const $ = {
  descriptionDump: '.description-dump',
  logicDump: '.logic-dump',
  notesDump: '.notes-dump',
  priorityDump: '.priority-dump',
};

export function update(this: any, dump: any) {
  // 将各属性的 dump 数据传给对应的 ui-prop 自动渲染
  this.$.descriptionDump.render(dump.value.description);
  this.$.logicDump.render(dump.value.logic);
  this.$.notesDump.render(dump.value.notes);
  this.$.priorityDump.render(dump.value.priority);
}

export function ready(this: any) {
  // 自动渲染模式下，ui-prop type="dump" 会自动处理数据提交
  // 不需要手动监听事件
}

export function close(this: any) {}
