import { type InvoiceDetailUi } from "../../../entities/invoice";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { ImageCard } from "@/components/composite/image-card";
import { SplitRow, SplitLeft, SplitRight } from "@/components/composite/split-row";
import { Text } from "@/components/typography/text";
import { getInvoiceStatusTone } from "@/features/accounting/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type InvoiceDetailProps = {
  invoiceUi: InvoiceDetailUi;
  imageUrl?: string;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function InvoiceDetail({ invoiceUi, imageUrl }: InvoiceDetailProps) {
  const statusTone = getInvoiceStatusTone(invoiceUi.status);

  return (
    <>
      <SplitRow>
        <SplitLeft>
          <Card height={CARD_HEIGHT.full}>
            <DetailGrid>
              <DetailField label={translateKey(CK.id)} value={invoiceUi.id} />

              <DetailField
                label={translateKey(ACC.invoice.labels.orderCode)}
                value={invoiceUi.orderCode}
              />

              <DetailField
                label={translateKey(ACC.invoice.labels.status)}
                value={<Text tone={statusTone}>{invoiceUi.status}</Text>}
              />

              <DetailField
                label={translateKey(ACC.invoice.labels.amount)}
                value={invoiceUi.amount}
              />

              <DetailField
                label={translateKey(ACC.invoice.labels.partner)}
                value={invoiceUi.partnerName}
                span={2}
              />

              <DetailField
                label={translateKey(ACC.invoice.labels.dueDate)}
                value={invoiceUi.dueDate}
              />
            </DetailGrid>
          </Card>
        </SplitLeft>

        <SplitRight>
          <ImageCard
            title={translateKey(CK.image)}
            src={imageUrl}
            alt={invoiceUi.partnerName}
            height={CARD_HEIGHT.full}
          />
        </SplitRight>
      </SplitRow>
    </>
  );
}
