export type WorkMode = "remote" | "hybrid" | "onsite" | "unknown";
export type JobStatus = "new" | "saved" | "preparing" | "applied" | "rejected" | "archived";
export type LocationEligibility = "india_eligible" | "needs_verification" | "not_eligible";
export interface Job { id:string; title:string; company:string; locationText:string; countryCode:string|null; workMode:WorkMode; postedAt:string|null; postedDateVerified:boolean; sourceName:string; sourceUrl:string; description:string|null; skills:string[]; relevanceTags:string[]; eligibility:LocationEligibility; status:JobStatus; }
export interface CandidateProfile { fullName:string; email:string; phone:string; countryOfResidence:string; currentCtc?:string; expectedCtc?:string; noticePeriod?:string; workAuthorizationNotes?:string; }
