import React from 'react';

export function FormattedMessage({ content }: { content: string }) {
  return <div className="whitespace-pre-wrap leading-relaxed">{content}</div>;
}
