import { Order, Product, SimulatedEmail } from '../types';

export const INDON_DESTINATIONS = [
  { city: "DKI Jakarta (Jabodetabek)", zone: "Zone 1", baseReg: 9000, baseYes: 18000, baseSameDay: 25000 },
  { city: "Bandung, Jawa Barat", zone: "Zone 1", baseReg: 12000, baseYes: 24000, baseSameDay: 32000 },
  { city: "Surabaya, Jawa Timur", zone: "Zone 2", baseReg: 19000, baseYes: 35000, baseSameDay: 48000 },
  { city: "Yogyakarta, Jawa Tengah", zone: "Zone 2", baseReg: 16000, baseYes: 30000, baseSameDay: 42000 },
  { city: "Medan, Sumatera Utara", zone: "Zone 3", baseReg: 34000, baseYes: 58000, baseSameDay: 78000 },
  { city: "Denpasar, Bali", zone: "Zone 3", baseReg: 28000, baseYes: 48000, baseSameDay: 68000 },
  { city: "Makassar, Sulawesi Selatan", zone: "Zone 4", baseReg: 39000, baseYes: 69000, baseSameDay: 98000 },
];

/**
 * Auto Ongkir Calculator using Weight and Destination zone.
 */
export function calculateOngkir(
  totalWeightGrams: number,
  destinationCity: string,
  courierType: 'REG' | 'YES' | 'SAMEDAY',
  subtotal: number
): {
  weightKg: number;
  baseRatePerKg: number;
  calculatedFee: number;
  isFree: boolean;
  promoApplied: string;
} {
  // Free shipping above 1.5 million or standard promo above 750k
  if (subtotal >= 1500000) {
    return {
      weightKg: Math.ceil(totalWeightGrams / 1000) || 1,
      baseRatePerKg: 0,
      calculatedFee: 0,
      isFree: true,
      promoApplied: "OVERSIZED FREE SHIP (>1.5M IDR)"
    };
  }

  const dest = INDON_DESTINATIONS.find(d => d.city === destinationCity) || INDON_DESTINATIONS[0];
  const weightKg = Math.ceil(totalWeightGrams / 1000) || 1;

  let baseRatePerKg = dest.baseReg;
  if (courierType === 'YES') baseRatePerKg = dest.baseYes;
  if (courierType === 'SAMEDAY') baseRatePerKg = dest.baseSameDay;

  let calculatedFee = weightKg * baseRatePerKg;

  // 100% discount shipping above 750k
  if (subtotal >= 750000) {
    return {
      weightKg,
      baseRatePerKg,
      calculatedFee: 0,
      isFree: true,
      promoApplied: "HEAVY COTTON DISCOUNT (>750K IDR)"
    };
  }

  return {
    weightKg,
    baseRatePerKg,
    calculatedFee,
    isFree: false,
    promoApplied: "No promotions applicable"
  };
}

/**
 * Generates beautiful HTML Email template with responsive layout and Velora theme.
 */
function wrapInEmailTemplate(subject: string, contentHtml: string): string {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #050505; color: #FFFFFF; padding: 40px 20px; max-width: 600px; margin: 0 auto; border: 1px solid #222;">
      <div style="text-align: center; border-bottom: 1px solid #222; padding-bottom: 25px; margin-bottom: 30px;">
        <h1 style="font-size: 26px; font-weight: 900; letter-spacing: 5px; margin: 0; color: #FFFFFF;">VELORA</h1>
        <p style="font-size: 11px; letter-spacing: 3px; color: #c19a6b; margin: 5px 0 0; text-transform: uppercase;">Streetwear System Automations</p>
      </div>
      
      <div style="padding: 10px 10px;">
        <h2 style="font-size: 18px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; border-left: 2px solid #c19a6b; padding-left: 12px; margin-top: 0; margin-bottom: 20px; color: #eeeeee;">
          ${subject}
        </h2>
        
        ${contentHtml}
      </div>
      
      <div style="margin-top: 40px; padding-top: 25px; border-top: 1px solid #222; text-align: center; font-size: 10px; color: #666; letter-spacing: 1px; line-height: 1.6;">
        <p>© 2026 VELORA STREETWEAR. ALL RIGHTS RESERVED.</p>
        <p style="color: #c19a6b;">SCBD Jakarta Head Office — Cloud Automations Dispatcher</p>
        <p style="font-size: 9px; color: #444; margin-top: 10px;">This is a sandbox automation message dispatched automatically to farrel.adrnsyh15@gmail.com</p>
      </div>
    </div>
  `;
}

export function createSimulatedEmail(
  to: string,
  subject: string,
  bodyHtml: string
): SimulatedEmail {
  return {
    id: `ML-${Math.floor(100000 + Math.random() * 900000)}`,
    from: "noreply@velora-streetwear.com",
    to: to,
    subject: subject,
    bodyHtml: wrapInEmailTemplate(subject, bodyHtml),
    sentAt: new Date().toISOString(),
    isRead: false,
    status: 'delivered'
  };
}

export function generateInvoiceEmailHtml(order: Order, products: Product[]): string {
  const tableRows = order.items.map(it => {
    const prod = products.find(p => p.id === it.product_id);
    return `
      <tr>
        <td style="padding: 10px 0; color: #ccc; font-size: 13px;">
          <strong>${prod ? prod.name : 'Unknown Spec'}</strong><br/>
          <span style="font-size: 10px; color: #666;">Size: ${it.size} &nbsp;&middot;&nbsp; Color: ${it.color}</span>
        </td>
        <td style="padding: 10px 0; text-align: center; color: #ccc; font-size: 13px;">${it.quantity}</td>
        <td style="padding: 10px 0; text-align: right; color: #fff; font-size: 13px; font-family: monospace;">IDR ${it.price.toLocaleString('id-ID')}</td>
      </tr>
    `;
  }).join('');

  return `
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Hello <strong>Farrel Adriansyah</strong>,
    </p>
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      An official purchase invoice has been automatically generated by the Velora billing automation module. Your order status is currently marked <strong>UNPAID</strong>. Please complete the manual transfer to secure your pieces.
    </p>
    
    <div style="background-color: #111; padding: 15px; border: 1px solid #222; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse; font-size: 12px; color: #ccc;">
        <tr>
          <td style="padding: 4px 0;"><strong>Invoice Serial:</strong></td>
          <td style="padding: 4px 0; text-align: right; color: #c19a6b; font-family: monospace;">${order.order_number}</td>
        </tr>
        <tr>
          <td style="padding: 4px 0;"><strong>Courier Service:</strong></td>
          <td style="padding: 4px 0; text-align: right;">${order.shipping_courier}</td>
        </tr>
        <tr>
          <td style="padding: 4px 0;"><strong>Delivery To:</strong></td>
          <td style="padding: 4px 0; text-align: right; max-width: 250px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${order.shipping_address.split(',')[0]}</td>
        </tr>
      </table>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-top: 20px; border-bottom: 1px solid #222;">
      <thead>
        <tr style="border-bottom: 1px solid #222;">
          <th style="padding: 8px 0; text-align: left; color: #666; font-size: 11px;">SPECIMEN</th>
          <th style="padding: 8px 0; text-align: center; color: #666; font-size: 11px; width: 60px;">QTY</th>
          <th style="padding: 8px 0; text-align: right; color: #666; font-size: 11px; width: 120px;">PRICE</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
    </table>

    <table style="width: 100%; margin-top: 15px; font-size: 12px; color: #aaa;">
      <tr>
        <td style="padding: 4px 0;">Subtotal:</td>
        <td style="padding: 4px 0; text-align: right; font-family: monospace;">IDR ${order.total_amount.toLocaleString('id-ID')}</td>
      </tr>
      <tr>
        <td style="padding: 4px 0;">Calculated Ongkir:</td>
        <td style="padding: 4px 0; text-align: right; font-family: monospace;">IDR ${order.shipping_fee.toLocaleString('id-ID')}</td>
      </tr>
      ${order.discount_amount > 0 ? `
      <tr>
        <td style="padding: 4px 0; color: #4ade80;">Promo Discount:</td>
        <td style="padding: 4px 0; text-align: right; color: #4ade80; font-family: monospace;">- IDR ${order.discount_amount.toLocaleString('id-ID')}</td>
      </tr>
      ` : ''}
      <tr style="font-size: 15px; color: #fff; font-weight: bold; border-top: 1px dashed #333;">
        <td style="padding: 12px 0;">GRAND TOTAL:</td>
        <td style="padding: 12px 0; text-align: right; color: #c19a6b; font-family: monospace;">IDR ${order.grand_total.toLocaleString('id-ID')}</td>
      </tr>
    </table>

    <div style="background-color: #17110a; border: 1px solid #c19a6b33; padding: 15px; margin-top: 20px; font-size: 11px; text-transform: uppercase; color: #c19a6b; text-align: center; letter-spacing: 1px;">
      BCA target manual transfer: <strong>841-029-4109</strong> (PT VELORA APPAREL)
    </div>
  `;
}

export function generatePaymentApprovedEmailHtml(order: Order): string {
  return `
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Hello <strong>Farrel Adriansyah</strong>,
    </p>
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Great news! The Velora accounts automation engine has automatically verified and approved your manual Bank Wire Transfer recipe for order <strong>${order.order_number}</strong>.
    </p>

    <div style="background-color: #0d1b11; border: 1px solid #10b9813d; padding: 15px; color: #34d399; font-size: 12px; letter-spacing: 1px; text-align: center; text-transform: uppercase; font-weight: bold; margin: 20px 0;">
      ✔ PAYMENT CONFLICTS CHECK CLEARED · STATUS: PAID
    </div>

    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Your heavyweights are currently in custom packaging. As soon as the cargo is sealed, she will be automatically passed down to courier logistics services for shipping.
    </p>
    
    <div style="background-color: #111; padding: 15px; border: 1px solid #222; font-size: 12px; color: #ccc;">
      <strong>Details of verification:</strong><br/>
      Date Verified: ${new Date().toISOString().split('T')[0]} ${new Date().toTimeString().split(' ')[0]}<br/>
      Amount Logged: IDR ${order.grand_total.toLocaleString('id-ID')}<br/>
      Payment Token: TXN-${Math.floor(100201948 + Math.random() * 899020491)}
    </div>
  `;
}

export function generateOrderShippedEmailHtml(order: Order, airwaybill: string): string {
  return `
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Hello <strong>Farrel Adriansyah</strong>,
    </p>
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Your package <strong>${order.order_number}</strong> has departed from our SCBD Jakarta warehouse! The shipping carrier is now actively transporting your parcel.
    </p>

    <div style="background-color: #1a1711; border: 1px solid #f59e0b2e; padding: 15px; color: #fbbf24; font-size: 12px; letter-spacing: 1px; text-align: center; text-transform: uppercase; font-weight: bold; margin: 20px 0;">
      ✈ DISPATCHED VIA ${order.shipping_courier.toUpperCase()}
    </div>

    <div style="background-color: #111; padding: 20px; border: 1px solid #222; font-size: 12px; line-height: 1.8; color: #ccc; margin-bottom: 20px;">
      <strong>Tracking details:</strong><br/>
      AIRWAYBILL (AWB): <strong style="color: #fff; font-family: monospace; font-size: 14px; background: #000; padding: 2px 6px; border-radius: 2px;">${airwaybill}</strong><br/>
      Courier Carrier: ${order.shipping_courier}<br/>
      Origin Depot: SCBD Jakarta Selatan Main Hub<br/>
      Destination Address: ${order.shipping_address}
    </div>

    <p style="font-size: 12px; color: #666; font-style: italic;">
      Please monitor your real-time tracking code within the Customer Portal or wait for the auto-update completion.
    </p>
  `;
}

export function generateOrderDeliveredEmailHtml(order: Order): string {
  return `
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Hello <strong>Farrel Adriansyah</strong>,
    </p>
    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      Our automatic geolocational updates indicate that JNE/Sicepat cargo services have successfully delivered package <strong>${order.order_number}</strong> to your doorstep address.
    </p>

    <div style="background-color: #0d1b11; border: 1px solid #10b9813d; padding: 15px; color: #34d399; font-size: 12px; letter-spacing: 1px; text-align: center; text-transform: uppercase; font-weight: bold; margin: 20px 0;">
      ✓ CONSIGNMENT SECURELY DELIVERED
    </div>

    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      We appreciate your artistic rebellion support! We hope the heavyweight fleece drapings and structured silhouettes exceed your highest aesthetics expectancies.
    </p>

    <p style="font-size: 13px; line-height: 1.6; color: #999;">
      To help others within our drop subculture, please write a brief appraisal or rating statement for these garments directly on your dashboard.
    </p>

    <div style="text-align: center; margin-top: 25px;">
      <a href="https://ais-pre-tza4v43heiucbbjqjp37zd-631161782503.asia-southeast1.run.app" style="background-color: #FFFFFF; color: #000000; padding: 12px 25px; font-weight: bold; text-decoration: none; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; display: inline-block;">
        WRITE GARMENT REVIEW
      </a>
    </div>
  `;
}
