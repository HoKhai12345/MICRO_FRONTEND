export interface MenuAction {
  Action: string;
  ActionCode: number;
}

export interface MenuItem {
  Id: string;
  code: number;
  name: string;
  url: string | null;
  icon: string | null;
  active: boolean | null;
  open: boolean | null;
  route: boolean | null;
  level: number;
  ParentId: string | null;
  Actions: MenuAction[] | null;
  MenuCode: string | null;
  LanguageCodeKey: string | null;
  Order: number;
  Visible: boolean;
  MenusAppType: number;
  [key: string]: any; // Cho phép các trường khác
}

export interface CompanyAddress {
  Id: string | null;
  LatLng: {
    Lat: number;
    Lng: number;
  };
  Address: string;
  Name: string;
  CustName: string | null;
  CustMobile: string | null;
}

export interface ManagementConfig {
  Id: string;
  Key: string;
  Value: string;
  ConfigType: number;
  DataType: number;
  Note: string | null;
  AdditionalData: string | null;
}

export interface AdminRoleGroup {
  Id: string;
  Name: string;
}

export interface UserProfile {
  Id: string;
  fullName: string | null;
  userName: string | null;
  code: string | null;
  companyId: string;
  companyName: string | null;
  companyLocked: boolean;
  headerColor: string | null;
  expireDate: string | null;
  licenseName: string | null;
  isTrial: boolean;
  token: string | null;
  IsLogout: boolean | null;
  centerId: string | null;
  PartnerId: string | null;
  CustomerId: string | null;
  rank: number;
  companyAddress: CompanyAddress | null;
  accessCode: string | null;
  menus: MenuItem[] | null;
  ResultCode: number;
  managementConfigs: ManagementConfig[] | null;
  userIds: string[] | null;
  IsActive: boolean | null;
  Active: boolean | null;
  LockDate: number;
  LogLockDate: number;
  Description: string | null;
  UserRole: number;
  ObjectUser: number | null;
  AdminRoleGroup: AdminRoleGroup | null;
  versionBE: string | null;
  Background: string | null;
  Color: string | null;
  IsChangePasswordExpired: boolean | null;
  DateExpiredChangePassword: number;
}

export interface LoginResponse {
  state: boolean;
  code: number;
  message: string | null;
  data: UserProfile;
  dataSum: any | null;
}
