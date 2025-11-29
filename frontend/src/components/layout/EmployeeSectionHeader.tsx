interface EmployeeSectionHeaderProps {
  title: string;
}

export const EmployeeSectionHeader = ({
  title,
}: EmployeeSectionHeaderProps) => {
  return <h2 className="text-2xl font-semibold text-gray-800 mb-6">{title}</h2>;
};
