'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ColorLabel } from '@/components/ui/color-label';
import ClientStatus from '@/features/clients/components/ClientStatus';
import PdfChart from '@/features/pdfs/components/display/PdfChart';
import { ProjectType } from '@/features/projects/types/project';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { CircleIcon, MailIcon } from 'lucide-react';
import React, { PropsWithChildren, useMemo } from 'react';
import dayjs from 'dayjs';
import { Calendar } from '@/components/ui/calendar';
import { EDIT_REQUEST_STATUS_MAP } from '@/features/pdfs/types/pdf';
import { PDFStatus } from '@/features/pdfs/components/display/PdfStatus';
import PdfInfoLine from '@/features/pdfs/components/display/PdfInfoLine';
import Link from 'next/link';

const ClinetHomePage = () => {
  const { selectedProject } = useStore((state) => state.project);

  if (!selectedProject) {
    return (
      <div className="text-center text-2xl font-bold opacity-20 py-20">
        No project selected
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center gap-8">
          <h2>
            Hello
            {selectedProject?.user.name
              ? `, ${selectedProject?.user.name}`
              : ''}
            !
          </h2>
          <ClientStatus status={selectedProject?.user.status || 'active'} />
        </div>
        <PdfChart />
        <div className="flex gap-4">
          <div className="w-full flex flex-col gap-4">
            <ProjectCard project={selectedProject} />
            <WallCard project={selectedProject} />
          </div>
          <DeliveryCard project={selectedProject} />
        </div>
      </div>
    </>
  );
};

const ClientHomeCard = ({ children }: PropsWithChildren) => (
  <Card className="bg-white/60 py-4 [&>div]:px-5 gap-4">{children}</Card>
);

const ClientHomeTitle = ({ children }: PropsWithChildren) => (
  <CardTitle className="text-lg font-extrabold gap-0">{children}</CardTitle>
);

const ProjectCard = ({ project }: { project: ProjectType }) => (
  <ClientHomeCard>
    <CardHeader className="flex justify-between">
      <ClientHomeTitle>{project?.name}</ClientHomeTitle>
      <ColorLabel color="gray" variant="outline" size="sm">
        {project?.siteAddress}
      </ColorLabel>
    </CardHeader>
    <CardContent className="flex gap-4">
      {/* Start & End Date */}
      <div className="w-full">
        <div className="grid grid-cols-[auto_1fr] justify-between gap-x-2">
          <div className="relative min-h-14 h-full">
            <CircleIcon
              className="w-2 h-2 mt-1 relative z-2"
              fill="currentColor"
            />
            <div className="absolute border-r-2 border-gray-300 h-full left-[0.175rem] top-1 z-0" />
            <div
              className="mt-2 absolute border-r-2 border-primary left-[0.175rem] top-1 z-1"
              style={{
                height:
                  project?.startDate &&
                  project?.endDate &&
                  `${
                    (dayjs().diff(project?.startDate) /
                      dayjs(project?.endDate).diff(project?.startDate)) *
                    100
                  }%`,
              }}
            />
          </div>
          <div>
            <p className="text-xs font-medium">Start Date</p>
            <p className="font-bold">
              {project?.startDate?.toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              }) || '-'}
            </p>
          </div>
          <CircleIcon
            className="w-2 h-2 mt-1 text-gray-300"
            fill="currentColor"
          />
          <div>
            <p className="text-xs font-medium">End Date</p>
            <p className="font-bold">
              {project?.endDate?.toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              }) || '-'}
            </p>
          </div>
        </div>
      </div>
      {/* Sales Representative */}
      <Card className="w-fit border-gray-200/50 py-4">
        <CardContent className="px-4 flex items-center gap-4">
          <Avatar className="size-20 text-2xl">
            <AvatarImage src={project?.salesPerson?.avatar} />
            <AvatarFallback className="text-muted-foreground opacity-70">
              {project?.salesPerson?.name?.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-2 min-w-50">
            <div>
              <p className="text-sm font-medium">Sales Representative</p>
              <p className="text-lg font-bold">{project?.salesPerson?.name}</p>
            </div>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MailIcon className="w-2.5 h-2.5" />{' '}
              <span>{project?.user.email}</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </CardContent>
  </ClientHomeCard>
);

const DeliveryCard = ({ project }: { project: ProjectType }) => {
  const orders = useMemo(
    () =>
      project?.orders
        ?.toSorted((a, b) => dayjs(a.deliveryDate).diff(b.deliveryDate))
        .slice(0, 3) || [],
    [project?.orders]
  );

  return (
    <ClientHomeCard>
      <CardHeader>
        <ClientHomeTitle>Delivery Update</ClientHomeTitle>
      </CardHeader>
      <CardContent className="min-w-80 space-y-4">
        <Calendar
          mode="multiple"
          selected={orders.map((order) => new Date(order.deliveryDate))}
          className="w-full rounded-md border shadow-sm"
          captionLayout="dropdown"
          onSelect={() => {}}
        />
        <div className="flex gap-4 px-2">
          {orders.map((order) => (
            <div key={order.id} className="w-full">
              <p className="text-sm font-bold">Order No.</p>
              <p className="font-light">{order.id}</p>
            </div>
          ))}
          {orders.map((order) => (
            <div key={order.id} className="w-full">
              <p className="text-sm font-bold">Order Date</p>
              <p className="font-light">
                {order.deliveryDate?.toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </ClientHomeCard>
  );
};

const WallCard = ({ project }: { project: ProjectType }) => {
  const pdfs = useMemo(
    () =>
      // Sort pdfs by updatedAt of the first edit request
      project?.pdfDocuments
        ?.toSorted((a, b) =>
          dayjs(
            a.editRequests.toSorted((a, b) =>
              dayjs(a.createdAt).diff(b.createdAt)
            )[0].updatedAt
          ).diff(
            b.editRequests.toSorted((a, b) =>
              dayjs(a.createdAt).diff(b.createdAt)
            )[0].updatedAt
          )
        )
        .slice(0, 3) || [],
    [project?.pdfDocuments]
  );

  return (
    <ClientHomeCard>
      <CardHeader className="flex justify-between">
        <ClientHomeTitle>Wall Updates</ClientHomeTitle>
        <Link
          href={`/client/walls`}
          className="cursor-pointer hover:scale-105 active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full shadow bg-white text-muted-foreground"
        >
          ↗︎
        </Link>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <p className="text-sm font-extrabold">PDF</p>
          <p className="text-sm font-extrabold">Status</p>
          {pdfs.map((pdf) => (
            <>
              <PdfInfoLine fileName={pdf.name} iconSize="xs" />
              <p key={`${pdf.id}-status`}>
                <PDFStatus
                  outline={true}
                  size="xs"
                  status={EDIT_REQUEST_STATUS_MAP[pdf.editRequests[0].status]}
                />{' '}
              </p>
            </>
          ))}
        </div>
      </CardContent>
    </ClientHomeCard>
  );
};

export default ClinetHomePage;
