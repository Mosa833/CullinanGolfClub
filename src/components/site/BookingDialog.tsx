import { useMemo, useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  Send,
  Trophy,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BookingDialogProps {
  triggerLabel?: string;
  defaultBookingType?: string;
  options?: string[];
}

const defaultOptions = [
  "18-Hole Golf Round",
  "Golf Day Package",
  "Private Function",
  "Sunday Special",
];

export function BookingDialog({
  triggerLabel = "Book Now",
  defaultBookingType,
  options = defaultOptions,
}: BookingDialogProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [guests, setGuests] = useState("4");
  const [arrivalTime, setArrivalTime] = useState("10:00");
  const [bookingType, setBookingType] = useState(
    defaultBookingType || options[0] || defaultOptions[0],
  );
  const [submitted, setSubmitted] = useState(false);

  const summary = useMemo(() => {
    const prettyDate = selectedDate?.toLocaleDateString("en-ZA", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    return `${prettyDate} • ${guests} guest${Number(guests) > 1 ? "s" : ""} • ${arrivalTime}`;
  }, [arrivalTime, guests, selectedDate]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="mt-8 rounded-full bg-primary px-8 py-3 text-xs uppercase tracking-[0.25em] text-primary-foreground hover:bg-primary/90">
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-5xl overflow-hidden border-0 bg-[#f7f2e5] p-0 shadow-2xl">
        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative hidden min-h-[520px] bg-primary md:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_24%),linear-gradient(140deg,rgba(8,46,36,0.90),rgba(16,74,54,0.72))]" />
            <div className="relative flex h-full flex-col justify-between p-8 text-primary-foreground">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">Cullinan Golf Club</p>
                <h2 className="mt-3 font-display text-5xl leading-none">Book at<br />Cullinan Golf Club</h2>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">Your round</p>
                <p className="mt-2 text-sm text-white/85">{summary}</p>
              </div>
            </div>
          </div>

          <div className="bg-background p-6 sm:p-8">
            <DialogHeader className="space-y-2 text-left">
              <DialogTitle className="font-display text-3xl text-primary">Book at Cullinan Golf Club</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Reserve your tee time, event, or special occasion with us.
              </DialogDescription>
            </DialogHeader>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <BadgeCheck className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 text-lg font-semibold text-emerald-800">Booking request received</h3>
                <p className="mt-2 text-sm text-emerald-700">Our team will confirm your preferred slot shortly.</p>
              </div>
            ) : (
              <form
                className="mt-6 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    Select date
                  </label>
                  <div className="rounded-2xl border border-border bg-card p-2">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="mx-auto"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      <Users className="h-4 w-4" />
                      Guests
                    </label>
                    <Input
                      type="number"
                      min={1}
                      max={24}
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      <Clock3 className="h-4 w-4" />
                      Arrival time
                    </label>
                    <Input
                      type="time"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    <Trophy className="h-4 w-4" />
                    Booking type
                  </label>
                  <Select value={bookingType} onValueChange={setBookingType}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Choose a booking type" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full rounded-2xl bg-primary py-5 text-sm uppercase tracking-[0.25em] text-primary-foreground hover:bg-primary/90">
                  <Send className="mr-2 h-4 w-4" />
                  Submit booking
                </Button>
              </form>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
