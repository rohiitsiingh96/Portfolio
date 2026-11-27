import React from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
  title: string;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ type, title }) => {
  if (type === 'campus-pulse') {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="flex h-full w-full flex-col justify-between bg-[#F6F8FA] p-4 text-left select-none"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold tracking-tight text-zinc-900">
              Campus Pulse
            </span>
            <span className="text-[10px] text-zinc-400">·</span>
            <span className="text-[10px] font-medium text-[#2D5A88]">Events</span>
            <span className="text-[10px] text-zinc-400">·</span>
            <span className="text-[10px] text-zinc-500">Lost &amp; Found</span>
          </div>
          <span className="text-[10px] font-medium text-zinc-500">CU Portal</span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-2.5 py-2">
          <div className="col-span-7 space-y-2 rounded border border-zinc-200/90 bg-white p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-zinc-800">
                Upcoming Campus Events
              </span>
              <span className="text-[9px] text-zinc-400">3 active</span>
            </div>
            <div className="space-y-1.5 border-t border-zinc-100 pt-1.5">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="font-medium text-zinc-700">Tech Symposium</span>
                <span className="font-mono text-[9px] text-zinc-400">Block B3</span>
              </div>
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="font-medium text-zinc-700">Hackathon Briefing</span>
                <span className="font-mono text-[9px] text-zinc-400">Auditorium</span>
              </div>
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="font-medium text-zinc-700">GDG Study Jam</span>
                <span className="font-mono text-[9px] text-zinc-400">Lab 204</span>
              </div>
            </div>
          </div>

          <div className="col-span-5 space-y-2 rounded border border-zinc-200/90 bg-white p-2.5">
            <span className="block text-[10px] font-semibold text-zinc-800">
              Lost &amp; Found
            </span>
            <div className="space-y-1.5 border-t border-zinc-100 pt-1.5">
              <div>
                <p className="text-[9.5px] font-medium text-zinc-700">Student ID Card</p>
                <p className="text-[8.5px] text-zinc-400">Central Library · Verified</p>
              </div>
              <div>
                <p className="text-[9.5px] font-medium text-zinc-700">USB-C Adapter</p>
                <p className="text-[8.5px] text-zinc-400">Academic Block · Open</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-2 text-[9px] text-zinc-500">
          <span>Auth · Event Feed · Reporting</span>
          <span className="font-mono text-zinc-400">REST API</span>
        </div>
      </div>
    );
  }

  if (type === 'business-analytics') {
    return (
      <div
        aria-label={`${title} interface preview`}
        className="flex h-full w-full flex-col justify-between bg-[#F6F8FA] p-4 text-left select-none"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="text-[11px] font-bold tracking-tight text-zinc-900">
            Student Analytics Console
          </span>
          <span className="text-[10px] font-medium text-[#2D5A88]">Salesforce CRM</span>
        </div>

        <div className="my-auto space-y-2.5 py-2">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded border border-zinc-200/90 bg-white p-2">
              <p className="text-[8.5px] text-zinc-500">Custom Objects</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-zinc-900">Student__c</p>
            </div>
            <div className="rounded border border-zinc-200/90 bg-white p-2">
              <p className="text-[8.5px] text-zinc-500">Validation</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-zinc-900">Active Rules</p>
            </div>
            <div className="rounded border border-zinc-200/90 bg-white p-2">
              <p className="text-[8.5px] text-zinc-500">Reporting</p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-zinc-900">Dashboards</p>
            </div>
          </div>

          <div className="rounded border border-zinc-200/90 bg-white p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[9.5px] font-semibold text-zinc-800">
              <span>Cohort Performance Summary</span>
              <span className="font-normal text-zinc-400">Report View</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-16 text-[9px] text-zinc-600">Attendance</span>
                <div className="h-1.5 flex-1 rounded-xs bg-zinc-100">
                  <div className="h-1.5 w-4/5 rounded-xs bg-[#2D5A88]" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 text-[9px] text-zinc-600">Assessments</span>
                <div className="h-1.5 flex-1 rounded-xs bg-zinc-100">
                  <div className="h-1.5 w-3/4 rounded-xs bg-zinc-700" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 text-[9px] text-zinc-600">Milestones</span>
                <div className="h-1.5 flex-1 rounded-xs bg-zinc-100">
                  <div className="h-1.5 w-2/3 rounded-xs bg-zinc-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-2 text-[9px] text-zinc-500">
          <span>Data Model · Validation · Insights</span>
          <span className="font-mono text-zinc-400">CRM</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} interface preview`}
      className="flex h-full w-full flex-col justify-between bg-[#F6F8FA] p-4 text-left select-none"
    >
      <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-tight text-zinc-900">
            Buy Card
          </span>
          <span className="text-[10px] text-zinc-400">·</span>
          <span className="text-[10px] font-medium text-[#2D5A88]">Card Advisor</span>
        </div>
        <span className="text-[10px] text-zinc-500">AI API</span>
      </div>

      <div className="my-auto space-y-2 py-2">
        <div className="rounded border border-zinc-200/90 bg-white p-2.5">
          <p className="text-[9px] font-medium text-zinc-400">User Query</p>
          <p className="mt-0.5 text-[10px] font-medium text-zinc-800">
            &ldquo;Best cashback card for groceries &amp; how to raise my credit score?&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 rounded border border-zinc-200/90 bg-white p-2.5">
            <p className="text-[9px] font-semibold text-[#2D5A88]">Top Match</p>
            <p className="mt-0.5 text-[10px] font-semibold text-zinc-900">
              Everyday Rewards Card
            </p>
            <p className="mt-0.5 text-[8.5px] text-zinc-500">
              5% Grocery Cashback · Zero Annual Fee
            </p>
          </div>

          <div className="col-span-5 rounded border border-zinc-200/90 bg-white p-2.5">
            <p className="text-[9px] font-semibold text-zinc-800">Score Tip</p>
            <p className="mt-0.5 text-[8.5px] leading-snug text-zinc-600">
              Keep credit utilization under 30% before statement close.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200 pt-2 text-[9px] text-zinc-500">
        <span>Card Matching · Credit Score Recovery</span>
        <span className="font-mono text-zinc-400">Chatbot</span>
      </div>
    </div>
  );
};
