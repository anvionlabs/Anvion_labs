import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ContactForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!projectType || !budget || !timeline) {
      toast.error(
        "Please complete the project type, budget, and timeline fields.",
      );
      return;
    }
    setSubmitting(true);

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      work_email: String(data.get("work_email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      website: String(data.get("website") ?? "").trim() || null,
      project_type: projectType,
      budget,
      timeline,
      project_details: String(data.get("project_details") ?? "").trim(),
    };

    // 1. Dispatch formatted email directly to contact@anvionlabs.com
    let emailSent = false;
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/contact@anvionlabs.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Name: payload.name,
            "Work Email": payload.work_email,
            Company: payload.company,
            Website: payload.website || "Not provided",
            "Project Type": payload.project_type,
            Budget: payload.budget,
            Timeline: payload.timeline,
            "Project Details": payload.project_details,
            _subject: `🚀 New Lead: ${payload.name} from ${payload.company} - Anvion Labs`,
            _replyto: payload.work_email,
            _template: "table",
            _captcha: "false",
          }),
        },
      );
      const resData = await response.json().catch(() => null);
      if (
        response.ok ||
        (resData &&
          (resData.success === "true" ||
            resData.message?.includes("Activation")))
      ) {
        emailSent = true;
      }
    } catch (err) {
      console.error("Email dispatch failed:", err);
    }

    // 2. Also archive lead in Supabase database
    let supabaseSaved = false;
    try {
      const { error } = await supabase
        .from("contact_inquiries")
        .insert(payload);
      if (!error) supabaseSaved = true;
    } catch (err) {
      console.warn("Database archive failed:", err);
    }

    setSubmitting(false);

    if (emailSent || supabaseSaved) {
      setSubmitted(true);
      form.reset();
      setProjectType("");
      setBudget("");
      setTimeline("");
      toast.success("Enquiry sent! We have received your project details.");
    } else {
      toast.error(
        "Your enquiry could not be sent. Please email us directly at contact@anvionlabs.com.",
      );
    }
  };

  if (submitted)
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center rounded-xl border border-border bg-white p-8 text-center shadow-lg shadow-slate-200/50">
        <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={28} />
        </span>
        <h3 className="text-2xl font-semibold">
          Your project is on our radar.
        </h3>
        <p className="mt-3 max-w-sm text-muted-foreground">
          Thanks for reaching out! We've received your enquiry and will follow
          up with you shortly from <strong>contact@anvionlabs.com</strong>.
        </p>
        <Button
          variant="outline"
          className="mt-7"
          onClick={() => setSubmitted(false)}
        >
          Send another enquiry
        </Button>
      </div>
    );

  const inputClass =
    "h-12 rounded-md border-border bg-white text-foreground shadow-sm focus-visible:ring-emerald-400 focus-visible:border-emerald-500";
  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            className={inputClass}
            id="name"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="work_email">Work Email</Label>
          <Input
            className={inputClass}
            id="work_email"
            name="work_email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input
            className={inputClass}
            id="company"
            name="company"
            required
            minLength={2}
            autoComplete="organization"
            placeholder="Company name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="website">Website</Label>
          <Input
            className={inputClass}
            id="website"
            name="website"
            type="url"
            placeholder="https://"
          />
        </div>
        <div className="space-y-2">
          <Label>Project Type</Label>
          <Select value={projectType} onValueChange={setProjectType} required>
            <SelectTrigger className={inputClass}>
              <SelectValue placeholder="Select project type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="AI agents and automation">
                AI Agents & Automation
              </SelectItem>
              <SelectItem value="SaaS product">SaaS Product</SelectItem>
              <SelectItem value="Custom software">Custom Software</SelectItem>
              <SelectItem value="MVP">MVP Engineering</SelectItem>
              <SelectItem value="CRM automation">CRM Automation</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Budget</Label>
          <Select value={budget} onValueChange={setBudget} required>
            <SelectTrigger className={inputClass}>
              <SelectValue placeholder="Select investment range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="$0K–$5K">$0K–$5K</SelectItem>
              <SelectItem value="$5K–$15K">$5K–$15K</SelectItem>
              <SelectItem value="$15K–$30K">$15K–$30K</SelectItem>
              <SelectItem value="$30K–$60K">$30K–$60K</SelectItem>
              <SelectItem value="$60K–$100K+">$60K–$100K+</SelectItem>
              <SelectItem value="Not sure yet">Not sure yet</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label>Timeline</Label>
          <Select value={timeline} onValueChange={setTimeline} required>
            <SelectTrigger className={inputClass}>
              <SelectValue placeholder="When would you like to start?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Immediately">Immediately</SelectItem>
              <SelectItem value="Within 1 month">Within 1 month</SelectItem>
              <SelectItem value="1–3 months">1–3 months</SelectItem>
              <SelectItem value="3+ months">3+ months</SelectItem>
              <SelectItem value="Exploring options">
                Exploring options
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="project_details">Project Details</Label>
          <Textarea
            id="project_details"
            name="project_details"
            required
            minLength={20}
            maxLength={3000}
            className="min-h-36 rounded-md border-border bg-white text-foreground shadow-sm focus-visible:ring-emerald-400 focus-visible:border-emerald-500"
            placeholder="What are you building, what is slowing you down, or what would you like to automate?"
          />
        </div>
      </div>
      <Button
        type="submit"
        size="xl"
        className="mt-6 w-full rounded-md"
        disabled={submitting}
      >
        {submitting ? (
          <>
            <Loader2 className="animate-spin" /> Sending enquiry
          </>
        ) : (
          <>
            Start the Conversation <ArrowRight />
          </>
        )}
      </Button>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        No sales pressure. Just a focused conversation about the right next
        step.
      </p>
    </form>
  );
};

export default ContactForm;
