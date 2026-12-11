/**
 * The hero code window: one SAP project from login to deployment, then the
 * same idea in ABAP with RAP. Terminal steps show where commands run; editor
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
$ cds init bookshop
$ cd bookshop
$ cds watch`,
  },
  {
    view: "editor",
    file: "db/schema.cds",
    title: "Model the data in CDS",
    lang: "cds",
    code: `namespace my.bookshop;

entity Books {
  key ID : Integer;
  title  : String;
  stock  : Integer;
}`,
  },
  {
    view: "editor",
    file: "srv/cat-service.cds",
    title: "Expose it as an OData service",
    lang: "cds",
    code: `using my.bookshop as my from '../db/schema';

service CatalogService {
  @readonly entity Books as projection on my.Books;
}`,
  },
  {
    view: "editor",
    file: "srv/cat-service.js",
    title: "Add business logic in a service handler",
    lang: "javascript",
    code: `const cds = require('@sap/cds')
module.exports = class CatalogService extends cds.ApplicationService {
  init() {
    this.after('each', 'Books', book => {
      if (book.stock > 111) book.title += ' -- 11% discount!'
    })
    return super.init()
  }
}`,
  },
  {
    view: "editor",
    file: "srv/products.js",
    title: "Call S/4HANA with the SAP Cloud SDK",
    lang: "javascript",
    code: `const { executeHttpRequest } = require('@sap-cloud-sdk/http-client')

async function products() {
  const res = await executeHttpRequest(
    { destinationName: 'S4HANA' },
    { method: 'get', url: '/sap/opu/odata/sap/API_PRODUCT_SRV/A_Product' }
  )
  return res.data
}`,
  },
  {
    view: "editor",
    file: "app/annotations.cds",
    title: "Describe the Fiori list with annotations",
    lang: "cds",
    code: `annotate CatalogService.Books with @(
  UI.LineItem: [
    { Value: title },
    { Value: stock }
  ]
);`,
  },
  {
    view: "terminal",
    cwd: "~/bookshop",
    title: "Deploy the tables to SAP HANA Cloud",
    lang: "shellscript",
    code: `# Switch the database to SAP HANA Cloud
$ cds add hana
$ cds deploy --to hana`,
  },
  {
    view: "terminal",
    cwd: "~/bookshop",
    title: "Build and deploy the whole app as an MTA",
    lang: "shellscript",
    code: `# Package everything into one archive and deploy it
$ cds add mta
$ npm i -g mbt
$ mbt build
$ cf deploy mta_archives/bookshop_1.0.0.mtar`,
  },
  {
    view: "editor",
    file: "src/zi_book.ddls.asddls",
    title: "The same model in ABAP: a CDS view entity",
    lang: "cds",
    code: `@AccessControl.authorizationCheck: #NOT_REQUIRED
define root view entity ZI_Book
  as select from zbook
{
  key book_id as BookId,
      title   as Title,
      stock   as Stock
}`,
  },
  {
    view: "editor",
    file: "src/zbp_i_book.clas.locals_imp.abap",
    title: "And a RAP validation in the behaviour class",
    lang: "abap",
    code: `METHOD validateStock.
  READ ENTITIES OF zi_book IN LOCAL MODE
    ENTITY Book FIELDS ( Stock ) WITH CORRESPONDING #( keys )
    RESULT DATA(books).

  LOOP AT books INTO DATA(book) WHERE Stock < 0.
    APPEND VALUE #( %tky = book-%tky ) TO failed-book.
  ENDLOOP.
ENDMETHOD.`,
  },
];
