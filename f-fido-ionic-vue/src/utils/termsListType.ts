export interface questLogTermBodySubObject {
  termId: string,
  agree: string | boolean,
  agreeTime: string
}
export interface termObjectType {
  clientId?: string,
  termType: string,
  termId: string,
  agree: string,
  agreeTime: string,
  subList?: Array<questLogTermBodySubObject>
}