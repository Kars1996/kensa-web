import Link from 'next/link';

import type { ReleaseFile } from '@/lib/releases';

import { InlineCode } from '../../_components/inline-code';

const COLUMNS = [
  { label: 'File', width: 'w-[34%]' },
  { label: 'For', width: 'w-[24%]' },
  { label: 'Size', width: 'w-[10%]' },
  { label: 'SHA-256', width: 'w-[32%]' }
] as const;

export function FilesTable({ files }: { files: ReleaseFile[] }) {
  const macFile = files.find((file) => file.suffix === '.dmg');
  const windowsFile = files.find((file) => file.suffix === '-setup.exe');

  return (
    <>
      <div className='overflow-x-auto'>
        <table className='w-full min-w-[720px] border-separate border-spacing-0 overflow-clip rounded-[14px] bg-[#0E0E0D] text-sm ring-1 ring-white/8'>
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <th
                  key={column.label}
                  scope='col'
                  className={`${column.width} text-muted-foreground border-b border-white/7 bg-[#141413] px-4.5 py-3.5 text-left font-medium`}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file.name} className='[&:last-child>*]:border-b-0'>
                <th scope='row' className='border-b border-white/7 px-4.5 py-3.5 text-left align-top font-normal'>
                  <Link href={file.url} className='font-mono text-[13px] break-all hover:underline'>
                    {file.name}
                  </Link>
                </th>
                <td className='text-muted-foreground border-b border-white/7 px-4.5 py-3.5 align-top'>{file.target}</td>
                <td className='text-subtle border-b border-white/7 px-4.5 py-3.5 align-top whitespace-nowrap'>{file.size}</td>
                <td className='text-subtle border-b border-white/7 px-4.5 py-3.5 align-top font-mono text-[12px] break-all'>
                  {file.sha256 ?? 'Not published'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className='text-subtle mt-4.5 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm'>
        {macFile ? (
          <>
            <span>Check on macOS:</span>
            <InlineCode>shasum -a 256 {macFile.name}</InlineCode>
          </>
        ) : null}
        {windowsFile ? (
          <>
            <span className='sm:ml-2.5'>On Windows:</span>
            <InlineCode>Get-FileHash .\{windowsFile.name}</InlineCode>
          </>
        ) : null}
      </div>
    </>
  );
}
