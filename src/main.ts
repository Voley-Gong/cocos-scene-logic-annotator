/**
 * Main Extension Process Entry
 * 
 * Handles extension lifecycle, message routing, and panel management.
 */

export const methods = {
  /**
   * Open the Scene Logic Annotator panel
   */
  async openPanel() {
    await Editor.Panel.open('scene-logic-annotator.default');
  },

  /**
   * Query the scene tree by calling the scene script
   */
  async queryTree() {
    const result = await Editor.Message.request('scene', 'execute-scene-script', {
      name: 'scene-logic-annotator',
      method: 'querySceneTree',
      args: [],
    });
    return result;
  },

  /**
   * Export scene as Markdown
   */
  async exportMarkdown() {
    const result = await Editor.Message.request('scene', 'execute-scene-script', {
      name: 'scene-logic-annotator',
      method: 'exportMarkdown',
      args: [],
    });
    return result;
  },

  /**
   * Export scene as JSON
   */
  async exportJSON() {
    const result = await Editor.Message.request('scene', 'execute-scene-script', {
      name: 'scene-logic-annotator',
      method: 'exportJSON',
      args: [],
    });
    return result;
  },

  /**
   * Export scene as AI Prompt
   */
  async exportPrompt() {
    const result = await Editor.Message.request('scene', 'execute-scene-script', {
      name: 'scene-logic-annotator',
      method: 'exportPrompt',
      args: [],
    });
    return result;
  },

  /**
   * Copy text content to clipboard (delegates to panel)
   */
  async copyToClipboard(text: string) {
    // This is handled in the panel process directly via Electron clipboard
    return { success: true };
  },
};

export function load() {
  console.log('[Scene Logic Annotator] Extension loaded');
}

export function unload() {
  console.log('[Scene Logic Annotator] Extension unloaded');
}
