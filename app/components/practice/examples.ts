export const EXAMPLES: { id: string; name: string; code: string }[] = [
  {
    id: "report",
    name: "A first report",
    code: `REPORT zhello.

DATA name TYPE string VALUE 'Nadia'.
WRITE / |Hello, { name }. Today is a good day for ABAP.|.

DO 3 TIMES.
  WRITE / |Line { sy-index }|.
ENDDO.`,
  },
  {
    id: "sql",
    name: "Read from the database",
    code: `REPORT zjobs.

" zhc_job, zhc_tech and zhc_part are ready to use.
SELECT j~job_id, j~trade, j~hours, t~name
  FROM zhc_job AS j
  LEFT OUTER JOIN zhc_tech AS t ON t~tech_id = j~tech_id
  WHERE j~status <> 'DONE'
  ORDER BY j~job_id
  INTO TABLE @DATA(jobs).

LOOP AT jobs INTO DATA(job).
  WRITE / |{ job-job_id }  { job-trade WIDTH = 10 } { job-hours } h  { job-name }|.
ENDLOOP.`,
  },
  {
    id: "console",
    name: "A class for the ADT console",
    code: `CLASS zcl_demo DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_oo_adt_classrun.
ENDCLASS.

CLASS zcl_demo IMPLEMENTATION.
  METHOD if_oo_adt_classrun~main.
    " In ADT you start this with F9.
    SELECT trade, hours FROM zhc_job WHERE hours > 4 INTO TABLE @DATA(long_jobs).
    out->write( |{ lines( long_jobs ) } long jobs| ).
    out->write( long_jobs ).
  ENDMETHOD.
ENDCLASS.`,
  },
  {
    id: "group",
    name: "Group and add up",
    code: `REPORT zgroup.

SELECT trade, hours FROM zhc_job INTO TABLE @DATA(jobs).

LOOP AT jobs INTO DATA(job) GROUP BY job-trade INTO DATA(trade).
  DATA(sum) = 0.
  LOOP AT GROUP trade INTO DATA(member).
    sum = sum + member-hours.
  ENDLOOP.
  WRITE / |{ trade WIDTH = 10 } { sum } h|.
ENDLOOP.`,
  },
  {
    id: "class",
    name: "A local class",
    code: `REPORT zinvoice.

CLASS lcl_invoice DEFINITION.
  PUBLIC SECTION.
    METHODS add IMPORTING text TYPE string amount TYPE i.
    METHODS print.
  PRIVATE SECTION.
    TYPES: BEGIN OF ty_line,
             text   TYPE string,
             amount TYPE i,
           END OF ty_line.
    DATA lines TYPE STANDARD TABLE OF ty_line WITH EMPTY KEY.
ENDCLASS.

CLASS lcl_invoice IMPLEMENTATION.
  METHOD add.
    APPEND VALUE #( text = text amount = amount ) TO lines.
  ENDMETHOD.
  METHOD print.
    DATA total TYPE i.
    LOOP AT lines INTO DATA(line).
      WRITE / |{ line-text WIDTH = 20 } { line-amount WIDTH = 6 ALIGN = RIGHT } MYR|.
      total = total + line-amount.
    ENDLOOP.
    WRITE / |{ 'Total' WIDTH = 20 } { total WIDTH = 6 ALIGN = RIGHT } MYR|.
  ENDMETHOD.
ENDCLASS.

START-OF-SELECTION.
  DATA(invoice) = NEW lcl_invoice( ).
  invoice->add( text = \`Labour, 3 hours\` amount = 270 ).
  invoice->add( text = \`Filter\` amount = 45 ).
  invoice->print( ).`,
  },
  {
    id: "exception",
    name: "Catch an error",
    code: `REPORT zcatch.

DATA(technicians) = 0.

TRY.
    DATA(hours_each) = 40 / technicians.
    WRITE / hours_each.
  CATCH cx_sy_zerodivide INTO DATA(error).
    WRITE / |Nobody is working today: { error->get_text( ) }|.
ENDTRY.

" Take the TRY away and see what happens.`,
  },
];
