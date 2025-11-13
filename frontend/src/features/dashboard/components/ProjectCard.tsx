import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ColorLabel } from '@/components/ui/color-label';
import { Spinner } from '@/components/ui/spinner';
import dayjs from 'dayjs';
import { CircleIcon, MailIcon } from 'lucide-react';
import { DashboardType } from '../types/dashboardType';
import { DashboardCard, DashboardTitle } from './DashboardCard';

const ProjectCard = ({ project }: { project?: DashboardType['project'] }) => (
  <DashboardCard>
    {project && (
      <CardHeader className="flex justify-between">
        <DashboardTitle>{project?.name}</DashboardTitle>
        <ColorLabel color="gray" variant="outline" size="sm">
          {project?.address}
        </ColorLabel>
      </CardHeader>
    )}
    <CardContent className="flex gap-4">
      {project ? (
        <>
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
                  {(project?.startDate as Date)?.toLocaleDateString(undefined, {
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
                  {(project?.endDate as Date).toLocaleDateString(undefined, {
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
                {project?.salesPerson?.profileUrl ? (
                  <AvatarImage src={project?.salesPerson?.profileUrl} />
                ) : (
                  <AvatarFallback className="text-muted-foreground opacity-70">
                    {project?.salesPerson?.name?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex flex-col gap-2 min-w-50">
                <div>
                  <p className="text-sm font-medium">Sales Representative</p>
                  <p className="text-lg font-bold">
                    {project?.salesPerson?.name}
                  </p>
                </div>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MailIcon className="w-2.5 h-2.5" />{' '}
                  <span>{project?.salesPerson?.email}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <div className="text-center text-sm text-muted-foreground flex justify-center items-center h-full w-full">
          <Spinner />
        </div>
      )}
    </CardContent>
  </DashboardCard>
);

export default ProjectCard;
