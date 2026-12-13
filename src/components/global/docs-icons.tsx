import { createElement } from 'react';
import type { IconType } from 'react-icons';
import {
  FaBell,
  FaBookOpen,
  FaCodeBranch,
  FaCog,
  FaExclamationTriangle,
  FaFileAlt,
  FaFileCode,
  FaFlag,
  FaFlagCheckered,
  FaFolderOpen,
  FaHistory,
  FaInbox,
  FaKeyboard,
  FaListUl,
  FaLock,
  FaPaperPlane,
  FaPencilAlt,
  FaPlug,
  FaRocket,
  FaShieldAlt,
  FaSitemap,
  FaTasks,
  FaWrench
} from 'react-icons/fa';

const DOCS_ICONS: Record<string, IconType> = {
  index: FaBookOpen,
  'getting-started': FaRocket,
  'first-review': FaFlagCheckered,
  'connect-a-host': FaPlug,
  inbox: FaInbox,
  reviewing: FaCodeBranch,
  're-reviewing': FaHistory,
  'submitting-a-review': FaPaperPlane,
  'local-repositories': FaFolderOpen,
  'work-items': FaTasks,
  flags: FaFlag,
  'starter-rules': FaListUl,
  'kensa-yml-reference': FaFileCode,
  settings: FaCog,
  editors: FaPencilAlt,
  notifications: FaBell,
  shortcuts: FaKeyboard,
  'privacy-and-security': FaLock,
  'unsigned-builds': FaShieldAlt,
  troubleshooting: FaWrench,
  'known-limitations': FaExclamationTriangle,
  architecture: FaSitemap
};

export function getDocsIcon(filePath: string) {
  const slug = filePath.replace(/\.mdx?$/, '').split('/').pop() ?? '';
  return createElement(DOCS_ICONS[slug] ?? FaFileAlt);
}
