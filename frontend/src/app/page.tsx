'use client';

import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { OrderStatus, OrderStatusClient } from '@/features/orders/components/display/OrderStatus';
import { PDFStatus, PDFStatusClient } from '@/features/pdfs/components/display/PdfStatus';
import { Status } from '@/components/common/Status';

export default function Home() {
  return (
    <div>
      <Link href="/data-table">Data Table</Link>
      <Button variant="blue" href="/data-table">
        Blue
      </Button>
      <h1>H1 text-5xl</h1>
      <h2>H2 text-4xl</h2>
      <h3>H3 text-3xl</h3>
      <h4>H4 text-2xl</h4>
      <h5>H5 text-xl</h5>
      <div className="bg-blue-50 text-blue-500 p-4 rounded-xl font-extrabold border-6 border-real-white shadow m-8">
        Color Test
      </div>
      <Button size="lg" variant="outline" href="#123">
        gfggfghfgfg
      </Button>
      <div className="flex gap-4 m-4">
        <Button size="lg" icon={<ArrowRightIcon className="size-4" />}>
          lghgghhjgfggfghfgfg
        </Button>
        <Button size="md">md</Button>
        <Button size="sm">sm</Button>
      </div>

      <Chip color="primary">Primary</Chip>
      <Chip color="primary" size="sm">
        Primary
      </Chip>
      <Chip color="red">Red</Chip>
      <Chip color="green">Green</Chip>
      <Chip color="blue">Blue</Chip>
      <Chip color="yellow">Yellow</Chip>
      <Chip color="yellow" variant="outline" size="sm">
        Yellow
      </Chip>
      <Chip color="purple" rounded="md">
        Purple
      </Chip>
      <Chip color="brown">Brown</Chip>
      <Chip color="gray">Gray</Chip>
      <Chip color="black">Black</Chip>
      <Chip color="white">White</Chip>

      <form className="m-8 p-8">
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Payment Method</FieldLegend>
            <FieldDescription>
              All transactions are secure and encrypted
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                  Name on Card
                </FieldLabel>
                <Input
                  id="checkout-7j9-card-name-43j"
                  placeholder="Evil Rabbit"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                  Card Number
                </FieldLabel>
                <Input
                  id="checkout-7j9-card-number-uw1"
                  placeholder="1234 5678 9012 3456"
                  required
                />
                <FieldDescription>
                  Enter your 16-digit card number
                </FieldDescription>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-exp-month-ts6">
                    Month
                  </FieldLabel>
                  <Select defaultValue="">
                    <SelectTrigger id="checkout-exp-month-ts6">
                      <SelectValue placeholder="MM" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="01">01</SelectItem>
                      <SelectItem value="02">02</SelectItem>
                      <SelectItem value="03">03</SelectItem>
                      <SelectItem value="04">04</SelectItem>
                      <SelectItem value="05">05</SelectItem>
                      <SelectItem value="06">06</SelectItem>
                      <SelectItem value="07">07</SelectItem>
                      <SelectItem value="08">08</SelectItem>
                      <SelectItem value="09">09</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="11">11</SelectItem>
                      <SelectItem value="12">12</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-year-f59">
                    Year
                  </FieldLabel>
                  <Select defaultValue="">
                    <SelectTrigger id="checkout-7j9-exp-year-f59">
                      <SelectValue placeholder="YYYY" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                      <SelectItem value="2027">2027</SelectItem>
                      <SelectItem value="2028">2028</SelectItem>
                      <SelectItem value="2029">2029</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-cvv">CVV</FieldLabel>
                  <Input id="checkout-7j9-cvv" placeholder="123" required />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Billing Address</FieldLegend>
            <FieldDescription>
              The billing address associated with your payment method
            </FieldDescription>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-optional-comments">
                  Comments
                </FieldLabel>
                <Textarea
                  id="checkout-7j9-optional-comments"
                  placeholder="Add any additional comments"
                  className="resize-none"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <Button type="submit">Submit</Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Field>
          <Field>
            <OrderStatus status="manufacturing" size="xs" />
            <OrderStatusClient status="delivering" size="xs" />
          </Field>
          <Field>
            <PDFStatus status="edit_requested" size="xs" />
            <PDFStatusClient status="ordered" size="xs" />
          </Field>
          <Field>
            <Status status="custom_status" color="purple" size="xs" />
            <Status
              status="another_status"
              color="blue"
              size="md"
            />
            <Status status="default" size="md" flat />
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
