import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Facebook, Twitter, Instagram, MessageCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface FooterProps {
  locale: string
}

const footerLinks = {
  ja: [
    {
      title: '製品',
      links: [
        { label: 'iPhone', href: '/products?brand=apple' },
        { label: 'MacBook', href: '/products?category=laptop' },
        { label: 'iPad', href: '/products?category=tablet' },
        { label: 'アクセサリー', href: '/products?category=accessories' },
      ],
    },
    {
      title: 'サービス',
      links: [
        { label: '租用流程', href: '/how-it-works' },
        { label: '料金プラン', href: '/pricing' },
        { label: '法人概要', href: '/corporate' },
        { label: '保险について', href: '/insurance' },
      ],
    },
    {
      title: 'サポート',
      links: [
        { label: 'よくある質問', href: '/faq' },
        { label: 'お問い合わせ', href: '/contact' },
        { label: '配送について', href: '/shipping' },
        { label: '返却について', href: '/returns' },
      ],
    },
    {
      title: '会社情報',
      links: [
        { label: '会社概要', href: '/about' },
        { label: '利用規約', href: '/terms' },
        { label: 'プライバシーポリシー', href: '/privacy' },
        { label: '特定商取引法', href: '/tokushoho' },
      ],
    },
  ],
  en: [
    {
      title: 'Products',
      links: [
        { label: 'iPhone', href: '/products?brand=apple' },
        { label: 'MacBook', href: '/products?category=laptop' },
        { label: 'iPad', href: '/products?category=tablet' },
        { label: 'Accessories', href: '/products?category=accessories' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'How It Works', href: '/how-it-works' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Business', href: '/corporate' },
        { label: 'Insurance', href: '/insurance' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact', href: '/contact' },
        { label: 'Shipping', href: '/shipping' },
        { label: 'Returns', href: '/returns' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Terms', href: '/terms' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Legal', href: '/legal' },
      ],
    },
  ],
}

const socialLinks = [
  { icon: MessageCircle, href: 'https://line.me', label: 'LINE' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
]

export function Footer({ locale }: FooterProps) {
  const t = useTranslations()
  const links = footerLinks[locale as keyof typeof footerLinks] || footerLinks.ja

  return (
    <footer className="bg-secondary/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-lg font-bold">R</span>
              </div>
              <span className="text-xl font-bold">RentTech</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              {locale === 'ja'
                ? '最新デバイスを必要な期間だけバーチャル所有'
                : 'Rent the latest devices for as long as you need'}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {links.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold mb-4">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        {/* Newsletter */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-medium mb-1">
              {locale === 'ja' ? 'ニュースレターを登録' : 'Subscribe to newsletter'}
            </h4>
            <p className="text-sm text-muted-foreground">
              {locale === 'ja'
                ? '新着製品情報やキャンペーン情報を受け取る'
                : 'Get the latest product updates and promotions'}
            </p>
          </div>
          <form className="flex gap-2 w-full md:w-auto">
            <Input
              type="email"
              placeholder={locale === 'ja' ? 'メールアドレス' : 'Your email'}
              className="w-full md:w-64"
            />
            <Button type="submit">
              {locale === 'ja' ? '登録' : 'Subscribe'}
            </Button>
          </form>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>{t('footer.copyright')}</p>
          <div className="flex gap-6">
            <Link href={`/${locale}/terms`} className="hover:text-primary transition-colors">
              {t('footer.terms')}
            </Link>
            <Link href={`/${locale}/privacy`} className="hover:text-primary transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:text-primary transition-colors">
              {t('footer.contact')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}