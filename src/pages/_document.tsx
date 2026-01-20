import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="zh-CN">
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#1890ff" />
        <meta name="description" content="摩托车考试管理系统后台" />
      </Head>
      <body>
        <noscript>您需要启用 JavaScript 才能运行此应用。</noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
