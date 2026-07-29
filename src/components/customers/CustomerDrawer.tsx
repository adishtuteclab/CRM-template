import { motion } from 'framer-motion'
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  User,
  DollarSign,
  ShoppingBag,
  StickyNote,
  Pencil,
} from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { CustomerTagList } from './CustomerTagBadge'
import { StatusBadge } from './StatusBadge'
import { ActivityTimeline } from '@/components/timeline/ActivityTimeline'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { formatCurrency, formatDate } from '@/utils/formatters'

export function CustomerDrawer() {
  const isOpen = useCustomerStore((s) => s.isDrawerOpen)
  const closeDrawer = useCustomerStore((s) => s.closeDrawer)
  const openEditModal = useCustomerStore((s) => s.openEditModal)
  const customer = useCustomerStore((s) =>
    s.selectedCustomerId ? s.getCustomerById(s.selectedCustomerId) : undefined,
  )

  if (!customer) {
    return (
      <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
        <SheetContent />
      </Sheet>
    )
  }

  const fullAddress = [
    customer.address.street,
    customer.address.city,
    customer.address.state,
    customer.address.zip,
    customer.address.country,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="pr-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <SheetTitle className="text-xl">{customer.name}</SheetTitle>
                <p className="mt-1 text-sm text-muted-foreground">{customer.company}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-8 shrink-0 gap-1.5 text-xs"
                onClick={() => openEditModal(customer.id)}
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusBadge status={customer.status} />
              <CustomerTagList tags={customer.tags} />
            </div>
          </motion.div>
        </SheetHeader>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-6 space-y-6 px-6 pb-8"
        >
          <section>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Contact information
            </h4>
            <div className="space-y-3">
              <InfoRow icon={Mail} label="Email" value={customer.email} />
              <InfoRow icon={Phone} label="Phone" value={customer.phone} />
              <InfoRow icon={Building2} label="Company" value={customer.company} />
              <InfoRow icon={MapPin} label="Address" value={fullAddress || '—'} />
            </div>
          </section>

          <Separator />

          <section className="grid grid-cols-2 gap-3">
            <MetricCard
              icon={DollarSign}
              label="Revenue"
              value={formatCurrency(customer.revenue)}
            />
            <MetricCard
              icon={ShoppingBag}
              label="Last purchase"
              value={formatDate(customer.lastPurchase)}
            />
          </section>

          <Separator />

          <section>
            <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Assigned salesperson
            </h4>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{customer.assignedSalesperson}</span>
            </div>
          </section>

          {customer.notes && (
            <>
              <Separator />
              <section>
                <h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <StickyNote className="h-3.5 w-3.5" />
                  Notes
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{customer.notes}</p>
              </section>
            </>
          )}

          <Separator />

          <section>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Activity timeline
            </h4>
            <ActivityTimeline customerId={customer.id} />
          </section>
        </motion.div>
      </SheetContent>
    </Sheet>
  )
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-sm break-words">{value}</p>
      </div>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-border/60 bg-muted/20 p-3.5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-[11px] font-medium">{label}</span>
      </div>
      <p className="mt-1.5 text-base font-semibold tabular-nums">{value}</p>
    </div>
  )
}
