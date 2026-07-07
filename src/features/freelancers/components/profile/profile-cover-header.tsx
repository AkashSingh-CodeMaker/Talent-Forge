"use client";

import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Clock,
  Globe,
  MapPin,
  MessageSquare,
  Share2,
  Star,
  Verified,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency } from "@/lib/format";
import type { FreelancerProfile } from "@/types";
import { ProfileStat } from "./profile-section";

interface ProfileCoverHeaderProps {
  profile: FreelancerProfile;
}

export function ProfileCoverHeader({ profile }: ProfileCoverHeaderProps) {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle">
      {/* Cover Banner */}
      <div className="relative h-44 sm:h-52 lg:h-56">
        <img
          src={profile.coverImage}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute right-4 top-4 flex gap-2">
          <Button size="icon" variant="secondary" className="glass h-9 w-9">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="relative px-6 pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="-mt-14 sm:-mt-16"
            >
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={fullName}
                  className="h-28 w-28 rounded-2xl border-4 border-background object-cover shadow-lg sm:h-32 sm:w-32"
                />
                {profile.verified && (
                  <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient shadow-md">
                    <Verified className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            </motion.div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-heading-xl">{fullName}</h1>
                {profile.featured && (
                  <Badge className="bg-brand-gradient border-0 text-white text-caption">
                    Featured
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-heading-sm text-muted-foreground">
                {profile.title}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  {profile.yearsOfExperience} years experience
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  {profile.timezone.replace("_", " ")}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {profile.rating} ({profile.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Talent Score + Rate */}
          <div className="flex flex-wrap items-center gap-4 lg:flex-col lg:items-end">
            <div className="glass-subtle rounded-xl px-5 py-3 text-center">
              <div className="flex items-center justify-center gap-2">
                <Zap className="h-5 w-5 text-brand-purple-400" />
                <span className="text-display-sm font-bold text-gradient-brand">
                  {profile.talentScore}
                </span>
              </div>
              <p className="text-caption text-muted-foreground">Talent Score</p>
              <Progress value={profile.talentScore} className="mt-2 h-1.5 w-24" />
            </div>
            <div className="text-right">
              <p className="text-display-sm font-bold">
                {formatCurrency(profile.hourlyRate)}
                <span className="text-body-md font-normal text-muted-foreground">
                  /hr
                </span>
              </p>
              <StatusBadge status={profile.availability} />
            </div>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-4 lg:grid-cols-6">
          <ProfileStat label="Projects" value={profile.completedProjects} />
          <ProfileStat label="Success rate" value={`${profile.successRate}%`} highlight />
          <ProfileStat label="Repeat clients" value={`${profile.repeatClients}%`} />
          <ProfileStat label="Response" value={profile.responseTime} />
          <ProfileStat label="Level" value={profile.level} />
          <ProfileStat
            label="Member since"
            value={new Date(profile.joinedAt).getFullYear()}
          />
        </div>
      </div>
    </div>
  );
}

export function ProfileSidebar({ profile }: { profile: FreelancerProfile }) {
  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      {/* Hire CTA */}
      <div className="glass-card overflow-hidden elevation-glow-brand">
        <div className="bg-brand-subtle px-6 py-4">
          <p className="text-heading-sm">Ready to hire?</p>
          <p className="text-body-sm text-muted-foreground">
            {profile.firstName} is {profile.availability === "available" ? "available now" : "accepting select projects"}
          </p>
        </div>
        <div className="space-y-3 p-6">
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-muted-foreground">Hourly rate</span>
            <span className="font-semibold">
              {formatCurrency(profile.hourlyRate)}/hr
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-muted-foreground">Talent Score</span>
            <span className="font-semibold text-brand-purple-400">
              {profile.talentScore}/100
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-muted-foreground">Response time</span>
            <span className="font-semibold">{profile.responseTime}</span>
          </div>
          <Button className="w-full" size="lg">
            Hire {profile.firstName}
          </Button>
          <Button variant="outline" className="w-full glass" asChild>
            <Link href={`/messages/conv-1`}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Message
            </Link>
          </Button>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 text-body-sm">
          <Clock className="h-4 w-4 text-brand-purple-400" />
          <span>Usually responds {profile.responseTime}</span>
        </div>
        <p className="mt-3 text-body-sm text-muted-foreground">
          Schedule a free 30-minute intro call to discuss your project
          requirements and timeline.
        </p>
        <Button variant="secondary" className="mt-4 w-full">
          Schedule a Call
        </Button>
      </div>

      {/* Trust badges */}
      <div className="glass-subtle rounded-xl p-4">
        <div className="flex flex-wrap gap-2">
          {profile.verified && (
            <Badge variant="success" className="gap-1">
              <Verified className="h-3 w-3" /> Verified
            </Badge>
          )}
          <Badge variant="secondary" className="gap-1">
            <Award className="h-3 w-3" /> Top Rated
          </Badge>
          <Badge variant="secondary">SOC2 Compliant</Badge>
        </div>
      </div>
    </div>
  );
}
