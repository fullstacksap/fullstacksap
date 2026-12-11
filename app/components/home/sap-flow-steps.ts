/**
 * The hero code window: HomeCrew's booking app (the CAP path's app 1) from
 * login to deployment, then the same idea in ABAP with RAP. Terminal steps show where commands run; editor
 * steps show the file the code lives in (abapGit names for ABAP objects).
 * Every command and snippet must be real (see the sap-senior-voice skill).
 * Keep each step at 9 lines or fewer so the hero still fits one screen.
 */
export type MorphStep = {
  title: string;
  lang: "shellscript" | "javascript" | "abap" | "cds";
  code: string;
} & ({ view: "terminal"; cwd: string } | { view: "editor"; file: string });

export const SAP_FLOW: MorphStep[] = [
  {
    view: "terminal",
    cwd: "~",
    title: "Log in to Cloud Foundry on SAP BTP",
    lang: "shellscript",
    code: `# Log in to your subaccount's Cloud Foundry space
$ cf login -a https://api.cf.eu10.hana.ondemand.com --sso
$ cf target -o my-org -s dev`,
  },
  {
    view: "terminal",
    cwd: "~",
    title: "Create a CAP project on your laptop",
    lang: "shellscript",
    code: `# Create a CAP project and run it locally
$ npm i -g @sap/cds-dk
$ cds init homecrew-bookings --nodejs
$ cd homecrew-bookings
$ cds watch`,
  },
  {
    view: "editor",
    file: "db/schema.cds",
    title: "Model the data in CDS",
    lang: "cds",
    code: `namespace homecrew;

entity Bookings {
  key ID        : Integer;
  customer      : Association to Customers;
  preferredDate : Date;
  status        : String default 'NEW';
}`,
  },
  {
    view: "editor",
    file: "srv/booking-service.cds",
    title: "Expose it as an OData service",
    lang: "cds",
    code: `using { homecrew as hc } from '../db/schema';

service BookingService {
  @readonly entity Services as projection on hc.Services;
  entity Bookings as projection on hc.Bookings;
}`,
  },
  {
    view: "editor",
    file: "srv/job-service.js",
    title: "Add business logic in a service handler",
    lang: "javascript",
    code: `import cds from '@sap/cds'
export default class JobService extends cds.ApplicationService {
  init() {
    this.before('DELETE', 'Bookings', req =>
      req.reject(405, 'Set status CANCELLED instead.'))
    return super.init()
  }
}`,
  },
  {
    view: "editor",
    file: "srv/customers.js",
    title: "Call S/4HANA with the SAP Cloud SDK",
    lang: "javascript",
    code: `import { executeHttpRequest } from '@sap-cloud-sdk/http-client'
const url = '/sap/opu/odata/sap/API_BUSINESS_PARTNER/A_BusinessPartner'

export async function customers() {
  const res = await executeHttpRequest(
    { destinationName: 'S4HANA' }, { method: 'get', url })
  return res.data
}`,
  },
  {
    view: "editor",
    file: "app/annotations.cds",
    title: "Describe the Fiori list with annotations",
    lang: "cds",
    code: `annotate JobService.Bookings with @(
  UI.LineItem: [
    { Value: customer.name, Label: 'Customer' },
    { Value: status,        Label: 'Status' }
  ]
);`,
  },
  {
    view: "terminal",
    cwd: "~/homecrew-bookings",
    title: "Deploy the tables to SAP HANA Cloud",
    lang: "shellscript",
    code: `# Switch the database to SAP HANA Cloud
$ cds add hana
$ cds deploy --to hana`,
  },
  {
    view: "terminal",
    cwd: "~/homecrew-bookings",
    title: "Build and deploy the whole app as an MTA",
    lang: "shellscript",
    code: `# Package everything into one archive and deploy it
$ cds add mta
$ npm i -g mbt
$ mbt build
$ cf deploy mta_archives/homecrew-bookings_1.0.0.mtar`,
  },
  {
    view: "editor",
    file: "src/zi_booking.ddls.asddls",
    title: "The same model in ABAP: a CDS view entity",
    lang: "cds",
    code: `@AccessControl.authorizationCheck: #NOT_REQUIRED
define root view entity ZI_Booking
  as select from zbooking
{
  key booking_id  as BookingId,
      customer_id as CustomerId,
      status      as Status,
      technician  as Technician
}`,
  },
  {
    view: "editor",
    file: "src/zbp_i_booking.clas.locals_imp.abap",
    title: "And a RAP validation in the behaviour class",
    lang: "abap",
    code: `METHOD validateTechnician.
  READ ENTITIES OF zi_booking IN LOCAL MODE
    ENTITY Booking FIELDS ( Status Technician )
    WITH CORRESPONDING #( keys ) RESULT DATA(jobs).
  LOOP AT jobs INTO DATA(job) WHERE Status = 'ASSIGNED'
                                AND Technician IS INITIAL.
    APPEND VALUE #( %tky = job-%tky ) TO failed-booking.
  ENDLOOP.
ENDMETHOD.`,
  },
];
