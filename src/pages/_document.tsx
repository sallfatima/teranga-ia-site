import Document, { Html, Head, Main, NextScript, DocumentContext } from 'next/document';
export default class SiteDocument extends Document<{ language: string }> {
  static async getInitialProps(ctx: DocumentContext) {
    const props = await Document.getInitialProps(ctx);
    return { ...props, language: ctx.pathname === '/en' || ctx.pathname.startsWith('/en/') ? 'en' : 'fr' };
  }
  render() {
    return <Html lang={this.props.language}><Head/><body><Main/><NextScript/></body></Html>;
  }
}
