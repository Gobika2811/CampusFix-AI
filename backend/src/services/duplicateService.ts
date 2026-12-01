import Report, { IReport } from '../models/Report';

export interface DuplicateCheckResult {
  hasDuplicate: boolean;
  duplicateReport: IReport | null;
  duplicateCount: number;
  message: string;
}

export const checkForDuplicateReports = async (
  block: string,
  floor: string,
  issueType: string,
  category: string
): Promise<DuplicateCheckResult> => {
  const activeReports = await Report.find({
    status: { $in: ['Pending', 'Assigned', 'In Progress'] },
    'location.block': { $regex: new RegExp(`^${block.trim()}$`, 'i') },
    $or: [
      { issueType },
      { category },
      { 'location.floor': { $regex: new RegExp(`^${floor.trim()}$`, 'i') } }
    ]
  }).sort({ createdAt: -1 });

  if (activeReports.length > 0) {
    const exactMatch = activeReports.find(
      (r) => r.issueType === issueType && r.location.floor.toLowerCase() === floor.trim().toLowerCase()
    );

    const primaryDuplicate = exactMatch || activeReports[0];
    const totalCount = activeReports.length;

    return {
      hasDuplicate: true,
      duplicateReport: primaryDuplicate,
      duplicateCount: totalCount,
      message: `Similar issue (${primaryDuplicate.issueType}) already reported in ${primaryDuplicate.location.block} - ${primaryDuplicate.location.floor}. (${totalCount} active report${totalCount > 1 ? 's' : ''})`
    };
  }

  return {
    hasDuplicate: false,
    duplicateReport: null,
    duplicateCount: 0,
    message: 'No similar active complaints found.'
  };
};