'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { ArrowLeft, CreditCard, MapPin, Calendar, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/utils'

const steps = [
  { id: 1, key: 'cart', icon: MapPin },
  { id: 2, key: 'delivery', icon: MapPin },
  { id: 3, key: 'payment', icon: CreditCard },
  { id: 4, key: 'confirm', icon: CheckCircle },
]

const mockItems = [
  { name: 'iPhone 15 Pro Max', price: 24500, days: 7 },
  { name: 'MacBook Pro 16inch', price: 30000, days: 7 },
]

const paymentMethods = [
  { id: 'credit_card', label: 'クレジットカード', labelEn: 'Credit Card', icon: '💳' },
  { id: 'paypay', label: 'PayPay', labelEn: 'PayPay', icon: '📱' },
  { id: 'apple_pay', label: 'Apple Pay', labelEn: 'Apple Pay', icon: '🍎' },
  { id: 'bank_transfer', label: '銀行振込', labelEn: 'Bank Transfer', icon: '🏦' },
]

export default function CheckoutPage() {
  const params = useParams()
  const router = useRouter()
  const locale = params.locale as string
  const t = useTranslations('checkout')

  const [currentStep, setCurrentStep] = useState(2)
  const [selectedPayment, setSelectedPayment] = useState('credit_card')

  const subtotal = 54500
  const deliveryFee = 0
  const tax = 5450
  const total = 59950

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href={`/${locale}/cart`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {locale === 'ja' ? 'カートに戻る' : 'Back to Cart'}
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">{t('title')}</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center h-10 w-10 rounded-full border-2 ${
                  currentStep >= step.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-muted text-muted-foreground'
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </div>
              <span
                className={`ml-2 text-sm ${
                  currentStep >= step.id ? 'font-medium' : 'text-muted-foreground'
                }`}
              >
                {currentStep >= step.id
                  ? step.key === 'cart'
                    ? locale === 'ja'
                      ? 'カート'
                      : 'Cart'
                    : step.key === 'delivery'
                    ? t('steps.delivery')
                    : step.key === 'payment'
                    ? t('steps.payment')
                    : t('steps.confirm')
                  : ''}
              </span>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle>{t('delivery.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">山田 太郎</p>
                      <p className="text-sm text-muted-foreground">
                        〒150-0001
                        <br />
                        東京都渋谷区神宮前1-1-1
                        <br />
                        サンプルビル 101号室
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">090-1234-5678</p>
                    </div>
                    <Button variant="outline" size="sm">
                      {locale === 'ja' ? '変更' : 'Change'}
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('delivery.deliveryDate')}</Label>
                    <Input type="date" defaultValue="2024-01-20" />
                  </div>
                  <div>
                    <Label>{t('delivery.timeSlot')}</Label>
                    <Input type="time" defaultValue="14:00" />
                  </div>
                </div>

                <div>
                  <Label>{t('delivery.notes')}</Label>
                  <Input placeholder={locale === 'ja' ? 'ご要望があれば入力' : 'Any special requests?'} />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>{t('payment.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedPayment}
                  onValueChange={setSelectedPayment}
                  className="space-y-3"
                >
                  {paymentMethods.map((method) => (
                    <div key={method.id}>
                      <RadioGroupItem
                        value={method.id}
                        id={method.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={method.id}
                        className="flex items-center gap-3 p-4 rounded-lg border cursor-pointer hover:bg-secondary/50 peer-data-[state=checked]:bg-primary/5 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <span>{locale === 'ja' ? method.label : method.labelEn}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {selectedPayment === 'credit_card' && (
                  <div className="mt-6 space-y-4 p-4 rounded-lg bg-secondary/50">
                    <div>
                      <Label>カード番号</Label>
                      <Input placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>有効期限</Label>
                        <Input placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label>CVC</Label>
                        <Input placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Insurance Option */}
            <Card>
              <CardHeader>
                <CardTitle>{t('insurance.title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="font-medium">{t('insurance.title')}</p>
                    <p className="text-sm text-muted-foreground">
                      {locale === 'ja'
                        ? '故障・破損時の修理代金をカバー'
                        : 'Covers repair costs for damage'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">¥{formatCurrency(Math.floor(subtotal * 0.05))}</p>
                    <p className="text-xs text-muted-foreground">{t('insurance.price')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button size="lg" className="w-full" onClick={() => setCurrentStep(4)}>
              {locale === 'ja' ? '注文を確定する' : 'Place Order'}
            </Button>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>{locale === 'ja' ? '注文摘要' : 'Order Summary'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockItems.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.days} {locale === 'ja' ? '日間' : 'days'}
                      </p>
                    </div>
                    <p>{formatCurrency(item.price)}</p>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t('summary.subtotal')}</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t('summary.deliveryFee')}</span>
                    <span>{deliveryFee === 0 ? '-' : formatCurrency(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t('summary.tax')}</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-lg">
                  <span>{t('summary.total')}</span>
                  <span>{formatCurrency(total)}</span>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  {locale === 'ja'
                    ? '価格は税込です'
                    : 'Prices include tax'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}