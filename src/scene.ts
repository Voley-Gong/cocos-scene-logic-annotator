/**
 * Scene Script - runs inside the Cocos Creator scene process
 * 
 * Provides methods to query the scene tree, collect LogicNote data,
 * and export in various formats (JSON, Markdown, AI Prompt).
 * 
 * Optimized: Only focuses on nodes with active LogicNote components.
 * Non-annotated nodes are shown only as context (path structure).
 */

declare const cc: any;

/** Interface for a serialized node in the scene tree */
interface SerializedNode {
  name: string;
  uuid: string;
  path: string;
  active: boolean;
  logicNote: {
    description: string;
    logic: string;
    notes: string;
    priority: number;
  } | null;
  hasActiveLogicNote: boolean; // true only if LogicNote exists AND node is active
  components: {
    name: string;
    type: string;
  }[];
  children: SerializedNode[];
}

/** Interface for the full scene export */
interface SceneExport {
  sceneName: string;
  timestamp: string;
  nodeCount: number;
  annotatedCount: number;
  activeAnnotatedCount: number;
  tree: SerializedNode;
}

/**
 * Recursively traverse a node and serialize it with LogicNote data
 */
function traverseNode(node: any, parentPath: string = ''): SerializedNode {
  const nodePath = parentPath ? `${parentPath}/${node.name}` : node.name;
  const isActiveInHierarchy = node.activeInHierarchy;

  // Try to get LogicNote component
  let logicNote: SerializedNode['logicNote'] = null;
  let hasActiveLogicNote = false;
  try {
    const logicNoteComp = node.getComponent('LogicNote') as any;
    if (logicNoteComp) {
      // Check if the component itself is enabled AND node is active
      const compEnabled = logicNoteComp.enabled !== false;
      hasActiveLogicNote = compEnabled && isActiveInHierarchy;
      logicNote = {
        description: logicNoteComp.description || '',
        logic: logicNoteComp.logic || '',
        notes: logicNoteComp.notes || '',
        priority: logicNoteComp.priority ?? 3,
      };
    }
  } catch (_e) {
    // LogicNote component not available - skip
  }

  return {
    name: node.name,
    uuid: node.uuid,
    path: nodePath,
    active: isActiveInHierarchy,
    logicNote,
    hasActiveLogicNote,
    components: node.components.map((comp: any) => ({
      name: comp.constructor.name,
      type: comp.__classname__ || 'Unknown',
    })),
    children: node.children.map((child: any) => traverseNode(child, nodePath)),
  };
}

/**
 * Count total nodes and annotated nodes in the tree
 */
function countNodes(tree: SerializedNode): { total: number; annotated: number; activeAnnotated: number } {
  let total = 1;
  let annotated = tree.logicNote ? 1 : 0;
  let activeAnnotated = tree.hasActiveLogicNote ? 1 : 0;
  for (const child of tree.children) {
    const counts = countNodes(child);
    total += counts.total;
    annotated += counts.annotated;
    activeAnnotated += counts.activeAnnotated;
  }
  return { total, annotated, activeAnnotated };
}

/**
 * Get all nodes with active LogicNote annotations
 */
function getActiveAnnotatedNodes(tree: SerializedNode): SerializedNode[] {
  const result: SerializedNode[] = [];
  if (tree.hasActiveLogicNote) {
    result.push(tree);
  }
  for (const child of tree.children) {
    result.push(...getActiveAnnotatedNodes(child));
  }
  return result;
}

/**
 * Check if a node or any descendant has an active LogicNote
 */
function hasActiveAnnotatedDescendant(node: SerializedNode): boolean {
  if (node.hasActiveLogicNote) return true;
  return node.children.some(child => hasActiveAnnotatedDescendant(child));
}

/**
 * Build the minimal path structure from root to an annotated node
 * Returns only the node names along the path
 */
function buildPathChain(tree: SerializedNode, targetPath: string): string[] {
  const targetParts = targetPath.split('/');
  // Walk down the tree matching path segments
  const chain: string[] = [];
  let current: SerializedNode | null = tree;
  for (let i = 0; i < targetParts.length; i++) {
    if (!current) break;
    chain.push(current.name);
    if (i < targetParts.length - 1) {
      current = current.children.find(c => c.name === targetParts[i + 1]) || null;
    }
  }
  return chain;
}

// ─── Exported Methods ────────────────────────────────────────────

export function load() {}
export function unload() {}

export const methods = {

  /**
   * Query the entire scene tree and return structured data
   */
  querySceneTree(): SceneExport | null {
    const director = cc.director;
    const scene = director.getScene();
    if (!scene) {
      return null;
    }
    const tree = traverseNode(scene);
    const counts = countNodes(tree);
    return {
      sceneName: scene.name,
      timestamp: new Date().toISOString(),
      nodeCount: counts.total,
      annotatedCount: counts.annotated,
      activeAnnotatedCount: counts.activeAnnotated,
      tree,
    };
  },

  /**
   * Export the scene tree as a JSON string
   */
  exportJSON(): string {
    const data = this.querySceneTree();
    if (!data) return JSON.stringify({ error: 'No scene loaded' }, null, 2);

    // Filter to only show annotated nodes and their path context
    const activeNodes = getActiveAnnotatedNodes(data.tree);
    const filtered = activeNodes.map(node => ({
      path: node.path,
      active: node.active,
      logicNote: node.logicNote,
      components: node.components.map(c => c.type),
    }));
    return JSON.stringify({
      sceneName: data.sceneName,
      timestamp: data.timestamp,
      annotatedNodeCount: filtered.length,
      annotatedNodes: filtered,
    }, null, 2);
  },

  /**
   * Export the scene tree as Markdown
   * Only shows nodes with active LogicNote in detail
   */
  exportMarkdown(): string {
    const data = this.querySceneTree();
    if (!data) return '# Error\n\nNo scene loaded.';

    const activeNodes = getActiveAnnotatedNodes(data.tree);
    const lines: string[] = [];

    lines.push(`# Scene: ${data.sceneName}`);
    lines.push('');
    lines.push(`> Generated: ${data.timestamp}`);
    lines.push(`> Total nodes: ${data.nodeCount} | Annotated (active): ${activeNodes.length}`);
    lines.push('');

    if (activeNodes.length === 0) {
      lines.push('*No nodes with active LogicNote annotations found.*');
      return lines.join('\n');
    }

    // Render only annotated nodes
    for (const node of activeNodes) {
      lines.push(`## 📝 ${node.path}`);
      lines.push('');
      if (node.logicNote!.description) {
        lines.push(`- **用途：** ${node.logicNote!.description}`);
      }
      if (node.logicNote!.logic) {
        lines.push(`- **逻辑：** ${node.logicNote!.logic}`);
      }
      if (node.logicNote!.notes) {
        lines.push(`- **注意事项：** ${node.logicNote!.notes}`);
      }
      lines.push(`- **优先级：** ${'⭐'.repeat(node.logicNote!.priority)}`);
      const compTypes = node.components.map(c => c.type).filter(t => t !== 'Node');
      if (compTypes.length > 0) {
        lines.push(`- **组件：** ${compTypes.join(', ')}`);
      }
      lines.push('');
    }

    return lines.join('\n');
  },

  /**
   * Export the scene tree as an AI programming prompt
   * Focuses on active LogicNote nodes, with minimal path context for structure
   */
  exportPrompt(): string {
    const data = this.querySceneTree();
    if (!data) return '# Error\n\nNo scene loaded.';

    const activeNodes = getActiveAnnotatedNodes(data.tree);
    const lines: string[] = [];

    lines.push(`# 场景结构：${data.sceneName}`);
    lines.push('');
    lines.push(`以下是当前场景中标注了逻辑说明的关键节点。`);
    lines.push(`场景总节点数: ${data.nodeCount}，关键注解节点数: ${activeNodes.length}。`);
    lines.push('');

    if (activeNodes.length === 0) {
      lines.push('*No nodes with active LogicNote annotations found.*');
      lines.push('Please add LogicNote components to key nodes and fill in their descriptions.');
      return lines.join('\n');
    }

    // Build a compact hierarchy view showing only paths to annotated nodes
    lines.push('## 🗺️ 场景层级概览');
    lines.push('');
    lines.push('```');
    lines.push(data.tree.name);

    // Render a compact tree showing only the path to annotated nodes
    function renderCompactTree(node: SerializedNode, depth: number) {
      const indent = '  '.repeat(depth);
      const isAnnotated = node.hasActiveLogicNote;
      const hasRelevantDescendant = hasActiveAnnotatedDescendant(node);
      
      // Skip this branch entirely if no relevant descendants
      if (!hasRelevantDescendant) return;

      const icon = isAnnotated ? '📝' : '├─';
      const suffix = isAnnotated ? ` ← [P${node.logicNote!.priority}]` : '';
      
      if (depth > 0) { // Skip root (already printed)
        lines.push(`${indent}${icon} ${node.name}${suffix}`);
      }

      for (const child of node.children) {
        renderCompactTree(child, depth + 1);
      }
    }

    renderCompactTree(data.tree, 0);
    lines.push('```');
    lines.push('');

    // Detailed section for each annotated node
    lines.push('## 📝 关键节点详情');
    lines.push('');

    for (const node of activeNodes) {
      const compTypes = node.components.map(c => c.type).filter(t => t !== 'Node');
      const typeInfo = compTypes.length > 0 ? compTypes.join(', ') : 'Node';

      lines.push(`### ${node.path} (${typeInfo})`);
      lines.push('');

      if (node.logicNote!.description) {
        lines.push(`- **用途：** ${node.logicNote!.description}`);
      }
      if (node.logicNote!.logic) {
        lines.push(`- **实现逻辑：** ${node.logicNote!.logic}`);
      }
      if (node.logicNote!.notes) {
        lines.push(`- **注意事项：** ${node.logicNote!.notes}`);
      }

      // Show direct children for context
      if (node.children.length > 0) {
        lines.push(`- **子节点：** ${node.children.map(c => c.name).join(', ')}`);
      }

      lines.push('');
    }

    // Summary table
    lines.push('---');
    lines.push('');
    lines.push('## 📋 注解节点摘要');
    lines.push('');
    lines.push('| 节点路径 | 用途 | 优先级 |');
    lines.push('|----------|------|--------|');
    for (const node of activeNodes) {
      const desc = node.logicNote!.description
        ? (node.logicNote!.description.length > 40
          ? node.logicNote!.description.substring(0, 40) + '...'
          : node.logicNote!.description)
        : '-';
      lines.push(`| \`${node.path}\` | ${desc} | ${'⭐'.repeat(node.logicNote!.priority)} |`);
    }
    lines.push('');

    lines.push('---');
    lines.push('');
    lines.push('请根据以上场景结构和逻辑描述，帮我编写相应的 TypeScript 组件代码。');

    return lines.join('\n');
  },
};
