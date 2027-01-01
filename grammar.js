
const CPP = require("tree-sitter-cpp/grammar");

module.exports = grammar(CPP, {
    name: "pec",

    rules: {
        _top_level_item: ($, original) => choice(
            ...original.members,
            $.pec_system_declaration,
            $.pec_component_declaration,
        ),

        pec_system_declaration: $ => seq(
            token(prec(1, "#system")),
            field("name", $.identifier),
            field("body", $.pec_system_body),
        ),

        pec_component_declaration: $ => seq(
            token(prec(1, "#component")),
            field("name", $.identifier),
            field("body", $.field_declaration_list),
        ),


        pec_system_body: $ => seq(
            "{",
            repeat(choice(
                $._block_item,
                $.pec_world_iterator,
            )),
            "}",
        ),



        pec_world_iterator: $ => seq(
            token(prec(1, "#World")),
            field("components", $.pec_world_iterator_component_list),
            field("body", $.compound_statement),
        ),

        pec_world_iterator_component_list: $ => seq(
            "<",
            $.pec_world_iterator_component,
            repeat(seq(
                ",",
                $.pec_world_iterator_component,
            )),
            ">",
        ),

        pec_world_iterator_component: $ => seq(
            field("access", optional($.pec_world_iterator_component_access)),
            field("type", $.type_descriptor),
            "as",
            field("alias", $.identifier),
        ),

        pec_world_iterator_component_access: _ => "mod",
    },
});
