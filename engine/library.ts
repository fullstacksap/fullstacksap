/**
 * A slim ABAP standard library for the browser: the exception classes a learner
 * meets, plus a few helpers. Same names and hierarchy as in a real system, much
 * less inside. Texts are our own wording, not SAP's.
 */
const exception = (name: string, parent: string, text = "", isAbstract = false): [string, string] => [
  `${name}.clas.abap`,
  `CLASS ${name} DEFINITION PUBLIC INHERITING FROM ${parent}${isAbstract ? " ABSTRACT" : ""} CREATE PUBLIC.
  PUBLIC SECTION.
    METHODS constructor IMPORTING textid LIKE textid OPTIONAL previous LIKE previous OPTIONAL.${text ? "\n    METHODS if_message~get_text REDEFINITION." : ""}
ENDCLASS.
CLASS ${name} IMPLEMENTATION.
  METHOD constructor.
    super->constructor( textid = textid previous = previous ).
  ENDMETHOD.${text ? `\n  METHOD if_message~get_text.\n    result = '${text}'.\n  ENDMETHOD.` : ""}
ENDCLASS.
`,
];

export const LIBRARY: [string, string][] = [
  [
    "if_oo_adt_classrun_out.intf.abap",
    `INTERFACE if_oo_adt_classrun_out PUBLIC.
  METHODS write IMPORTING data TYPE any name TYPE string OPTIONAL RETURNING VALUE(output) TYPE REF TO if_oo_adt_classrun_out.
ENDINTERFACE.
`,
  ],
  [
    "if_oo_adt_classrun.intf.abap",
    `INTERFACE if_oo_adt_classrun PUBLIC.
  METHODS main IMPORTING out TYPE REF TO if_oo_adt_classrun_out.
ENDINTERFACE.
`,
  ],
  [
    // The console of ADT: a value, a structure or a table, one row on each line.
    "zcl_fss_console.clas.abap",
    `CLASS zcl_fss_console DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_oo_adt_classrun_out.
  PRIVATE SECTION.
    METHODS line IMPORTING data TYPE any RETURNING VALUE(result) TYPE string.
ENDCLASS.
CLASS zcl_fss_console IMPLEMENTATION.
  METHOD if_oo_adt_classrun_out~write.
    DATA kind TYPE c LENGTH 1.
    DATA text TYPE string.
    FIELD-SYMBOLS <rows> TYPE ANY TABLE.
    FIELD-SYMBOLS <row> TYPE any.
    IF name IS NOT INITIAL.
      WRITE / name.
    ENDIF.
    DESCRIBE FIELD data TYPE kind.
    IF kind = 'h'.
      ASSIGN data TO <rows>.
      LOOP AT <rows> ASSIGNING <row>.
        text = line( <row> ).
        WRITE / text.
      ENDLOOP.
    ELSE.
      text = line( data ).
      WRITE / text.
    ENDIF.
    output = me.
  ENDMETHOD.
  METHOD line.
    DATA kind TYPE c LENGTH 1.
    DATA part TYPE string.
    FIELD-SYMBOLS <field> TYPE any.
    DESCRIBE FIELD data TYPE kind.
    IF kind = 'u' OR kind = 'v'.
      DO.
        ASSIGN COMPONENT sy-index OF STRUCTURE data TO <field>.
        IF sy-subrc <> 0.
          EXIT.
        ENDIF.
        DESCRIBE FIELD <field> TYPE kind.
        IF kind = 'h' OR kind = 'u' OR kind = 'v'.
          part = '(...)'.
        ELSE.
          part = |{ <field> }|.
        ENDIF.
        IF sy-index = 1.
          result = part.
        ELSE.
          result = |{ result }  { part }|.
        ENDIF.
      ENDDO.
    ELSE.
      result = |{ data }|.
    ENDIF.
  ENDMETHOD.
ENDCLASS.
`,
  ],
  [
    "if_message.intf.abap",
    `INTERFACE if_message PUBLIC.
  METHODS get_text RETURNING VALUE(result) TYPE string.
  METHODS get_longtext RETURNING VALUE(result) TYPE string.
ENDINTERFACE.
`,
  ],
  [
    "cx_root.clas.abap",
    `CLASS cx_root DEFINITION PUBLIC ABSTRACT CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_message.
    ALIASES get_text FOR if_message~get_text.
    ALIASES get_longtext FOR if_message~get_longtext.
    DATA textid TYPE c LENGTH 32 READ-ONLY.
    DATA previous TYPE REF TO cx_root READ-ONLY.
    METHODS constructor IMPORTING textid LIKE textid OPTIONAL previous LIKE previous OPTIONAL.
ENDCLASS.
CLASS cx_root IMPLEMENTATION.
  METHOD constructor.
    me->textid = textid.
    me->previous = previous.
  ENDMETHOD.
  METHOD if_message~get_text.
    result = 'An exception was raised.'.
  ENDMETHOD.
  METHOD if_message~get_longtext.
    result = get_text( ).
  ENDMETHOD.
ENDCLASS.
`,
  ],
  exception("cx_static_check", "cx_root", "", true),
  exception("cx_dynamic_check", "cx_root", "", true),
  exception("cx_no_check", "cx_root", "", true),
  exception("cx_sy_arithmetic_error", "cx_dynamic_check", "Arithmetic error."),
  exception("cx_sy_zerodivide", "cx_sy_arithmetic_error", "Division by zero."),
  exception("cx_sy_arithmetic_overflow", "cx_sy_arithmetic_error", "Overflow in an arithmetic operation."),
  exception("cx_sy_conversion_error", "cx_dynamic_check", "Conversion error."),
  exception("cx_sy_conversion_no_number", "cx_sy_conversion_error", "The value is not a number."),
  exception("cx_sy_conversion_overflow", "cx_sy_conversion_error", "Overflow during a conversion."),
  exception("cx_sy_data_access_error", "cx_dynamic_check", "Access to data failed."),
  exception("cx_sy_range_out_of_bounds", "cx_sy_data_access_error", "Access outside the string or field."),
  exception("cx_sy_itab_error", "cx_dynamic_check", "Error in an internal table."),
  exception("cx_sy_itab_line_not_found", "cx_sy_itab_error", "The table has no such row."),
  exception("cx_sy_itab_duplicate_key", "cx_sy_itab_error", "The key already exists in the table."),
  exception("cx_sy_ref_is_initial", "cx_dynamic_check", "The reference points to nothing."),
  exception("cx_sy_move_cast_error", "cx_dynamic_check", "The cast is not possible."),
  exception("cx_sy_sql_error", "cx_dynamic_check", "SQL error."),
  exception("cx_sy_open_sql_error", "cx_sy_sql_error", "ABAP SQL error."),
  exception("cx_sy_open_sql_db", "cx_sy_open_sql_error", "The database refused the statement."),
  [
    "cl_abap_char_utilities.clas.abap",
    `CLASS cl_abap_char_utilities DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    CLASS-DATA newline TYPE c LENGTH 1 READ-ONLY.
    CLASS-DATA horizontal_tab TYPE c LENGTH 1 READ-ONLY.
    CLASS-DATA cr_lf TYPE c LENGTH 2 READ-ONLY.
    CLASS-METHODS class_constructor.
ENDCLASS.
CLASS cl_abap_char_utilities IMPLEMENTATION.
  METHOD class_constructor.
    newline = |\\n|.
    horizontal_tab = |\\t|.
    cr_lf = |\\r\\n|.
  ENDMETHOD.
ENDCLASS.
`,
  ],
  [
    "string_table.ttyp.xml",
    `<?xml version="1.0" encoding="utf-8"?>
<abapGit version="v1.0.0" serializer="LCL_OBJECT_TTYP" serializer_version="v1.0.0"><asx:abap xmlns:asx="http://www.sap.com/abapxml" version="1.0"><asx:values><DD40V><TYPENAME>STRING_TABLE</TYPENAME><DDLANGUAGE>E</DDLANGUAGE><DATATYPE>STRG</DATATYPE><ACCESSMODE>T</ACCESSMODE><KEYDEF>D</KEYDEF><KEYKIND>N</KEYKIND><DDTEXT>Table of strings</DDTEXT></DD40V></asx:values></asx:abap></abapGit>`,
  ],
  [
    "abap.type.abap",
    `TYPE-POOL abap.
TYPES abap_bool TYPE c LENGTH 1.
CONSTANTS abap_true TYPE abap_bool VALUE 'X'.
CONSTANTS abap_false TYPE abap_bool VALUE ' '.
CONSTANTS abap_undefined TYPE abap_bool VALUE '-'.
`,
  ],
];
