import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCustomerStore } from '@/hooks/useCustomerStore'
import { activitySchema, type ActivityFormValues } from '@/lib/customer-schema'
import type { ActivityType } from '@/types/customer'

const activityTypes: { value: ActivityType; label: string }[] = [
  { value: 'call', label: 'Call' },
  { value: 'meeting', label: 'Meeting' },
  { value: 'email', label: 'Email' },
  { value: 'note', label: 'Note' },
  { value: 'task', label: 'Task' },
]

export function AddActivityModal() {
  const isOpen = useCustomerStore((s) => s.isAddActivityModalOpen)
  const customerId = useCustomerStore((s) => s.activityCustomerId)
  const closeAddActivityModal = useCustomerStore((s) => s.closeAddActivityModal)
  const addActivity = useCustomerStore((s) => s.addActivity)
  const customer = useCustomerStore((s) =>
    s.activityCustomerId ? s.getCustomerById(s.activityCustomerId) : undefined,
  )

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ActivityFormValues>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      type: 'note',
      title: '',
      description: '',
      user: '',
    },
  })

  useEffect(() => {
    if (isOpen && customer) {
      reset({
        type: 'note',
        title: '',
        description: '',
        user: customer.assignedSalesperson,
      })
    }
  }, [isOpen, customer, reset])

  const selectedType = watch('type')

  const onSubmit = (data: ActivityFormValues) => {
    if (!customerId) return
    addActivity(customerId, data)
    toast.success('Activity logged', {
      description: `${data.title} added to timeline.`,
    })
    reset()
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) closeAddActivityModal()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Log activity</DialogTitle>
          <DialogDescription>
            {customer
              ? `Add a new activity for ${customer.name}.`
              : 'Record a call, meeting, email, note, or task.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Activity type</Label>
            <Select
              value={selectedType}
              onValueChange={(v) => setValue('type', v as ActivityType)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {activityTypes.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="activity-title">Title</Label>
            <Input id="activity-title" placeholder="Follow-up call" {...register('title')} />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="activity-description">Description</Label>
            <Textarea
              id="activity-description"
              placeholder="What happened during this activity?"
              rows={3}
              {...register('description')}
            />
            {errors.description && (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="activity-user">Logged by</Label>
            <Input id="activity-user" placeholder="Your name" {...register('user')} />
            {errors.user && (
              <p className="text-xs text-destructive">{errors.user.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              Add to timeline
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
