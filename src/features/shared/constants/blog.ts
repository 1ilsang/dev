export const cliLogo = `

  \u001b[33m██╗ ██╗ ██╗    ███████╗ █████╗ ███╗   ██╗ \u001b[32m███\u001b[33m███╗
 ███║   ║ ██║    ██╔════╝██╔══██╗████╗  \u001b[32m██║██\u001b[33m╔════╝ 
 ╚██║ ██║ ██║    ███████╗█\u001b[32m██████║██╔██╗\u001b[33m ██║██║  ███╗
  ██║ ██║ ██║    ╚═══\u001b[32m═██║██╔\u001b[33m══██║██║╚██╗██║██║   ██║
  ██║ ██║ ██████╗██\u001b[32m████\u001b[33m█║██║  ██║██║ ╚████║╚██████╔╝
  ╚═╝ ╚═╝ ╚═════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝ 
																									 
							\u001b[31mThank you for visiting.\u001b[0m
		
`;
export enum ImageUrl {
  HOME = 'https://github.com/1ilsang/dev/assets/23524849/fc95aac8-dc78-4dff-8af4-3f2212a78656',
}
export enum MetaTitle {
  HOME = '1ilsang.dev',
}
// 한글 값을 enum에 두면 Turbopack(Next.js 16.2.6) 빌드가 실패해 객체로 둔다.
export const MetaDescription = {
  HOME: '프런트엔드 개발자 1ilsang의 기술 블로그',
} as const;
export enum MetaKeywords {
  HOME = '1ilsang, dev, front, frontend, react, software, developer, engineer, node.js, nodejs',
}
