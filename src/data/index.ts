import type {
  Locale,
  SiteText,
  SharedData,
  DiagramGeometry,
  DiagramText,
  DiagramData,
  ScreenshotGeometry,
  ScreenshotText,
  ScreenshotData,
} from './types';
import { sharedData } from './shared';
import { enText } from './en';
import { idText } from './id';

export function getShared(): SharedData {
  return sharedData;
}

export function getText(locale: Locale): SiteText {
  return locale === 'id' ? idText : enText;
}

export function buildDiagramData(geometry: DiagramGeometry, copy: DiagramText): DiagramData {
  return {
    title: copy.title,
    desc: copy.desc,
    width: geometry.width,
    height: geometry.height,
    nodes: geometry.nodes.map((node) => ({
      ...node,
      label: copy.nodes[node.id] ?? node.id,
    })),
    edges: geometry.edges.map((edge) => ({
      ...edge,
      label: copy.edges[`${edge.from}->${edge.to}`],
    })),
  };
}

export function buildScreenshotsData(
  items?: ScreenshotGeometry[],
  copy?: Record<string, ScreenshotText>
): ScreenshotData[] {
  if (!items || items.length === 0) return [];
  return items.map((item) => {
    const text = copy?.[item.id];
    return {
      id: item.id,
      src: item.src,
      title: text?.title ?? item.id,
      alt: text?.alt ?? text?.title ?? item.id,
      caption: text?.caption,
    };
  });
}

export * from './types';
