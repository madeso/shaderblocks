import './style.css'

import * as Blockly from 'blockly/core';
// Import the default blocks.
import * as libraryBlocks from 'blockly/blocks';
// Import a generator.
import {javascriptGenerator} from 'blockly/javascript';
// Import a message file.
import * as En from 'blockly/msg/en';

// document.querySelector<HTMLDivElement>('#app')!.innerHTML = ``

const toolbox : Blockly.utils.toolbox.ToolboxDefinition = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Logic',
      categorystyle: 'logic_category',
      contents: [
        {
          kind: 'block',
          type: 'controls_if',
        },
        {
          kind: 'block',
          type: 'logic_compare',
        },
        {
          kind: 'block',
          type: 'logic_operation',
        },
        {
          kind: 'block',
          type: 'logic_negate',
        },
        {
          kind: 'block',
          type: 'logic_boolean',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Loops',
      categorystyle: 'loop_category',
      contents: [
        {
          kind: 'block',
          type: 'controls_repeat_ext',
          inputs: {
            TIMES: {
              block: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'controls_whileUntil',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Math',
      categorystyle: 'math_category',
      contents: [
        {
          kind: 'block',
          type: 'math_number',
          fields: {
            NUM: 123,
          },
        },
        {
          kind: 'block',
          type: 'math_arithmetic',
        },
        {
          kind: 'block',
          type: 'math_single',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Text',
      categorystyle: 'text_category',
      contents: [
        {
          kind: 'block',
          type: 'text',
        },
        {
          kind: 'block',
          type: 'text_length',
        },
        {
          kind: 'block',
          type: 'text_print',
        },
      ],
    },
  ],
};

const startBlocks = {
  blocks: {
    languageVersion: 0,
    blocks: [
      {
        type: 'controls_if',
        inline: false,
        extraState: {
          hasElse: true,
        },
        inputs: {
          IF0: {
            block: {
              type: 'logic_compare',
              fields: {
                OP: 'EQ',
              },
              inputs: {
                A: {
                  block: {
                    type: 'math_arithmetic',
                    fields: {
                      OP: 'MULTIPLY',
                    },
                    inputs: {
                      A: {
                        block: {
                          type: 'math_number',
                          fields: {
                            NUM: 6,
                          },
                        },
                      },
                      B: {
                        block: {
                          type: 'math_number',
                          fields: {
                            NUM: 7,
                          },
                        },
                      },
                    },
                  },
                },
                B: {
                  block: {
                    type: 'math_number',
                    fields: {
                      NUM: 42,
                    },
                  },
                },
              },
            },
          },
          DO0: {
            block: {
              type: 'text_print',
              inline: false,
              inputs: {
                TEXT: {
                  block: {
                    type: 'text',
                    fields: {
                      TEXT: "Don't panic",
                    },
                  },
                },
              },
            },
          },
          ELSE: {
            block: {
              type: 'text_print',
              inline: false,
              inputs: {
                TEXT: {
                  block: {
                    type: 'text',
                    fields: {
                      TEXT: 'Panic',
                    },
                  },
                },
              },
            },
          },
        },
      },
    ],
  },
};

// todo(Gustav): save blocks to local storage
// todo(Gustav): switch to glsl blocks
// todo(Gustav): switch to glsl generator
// todo(Gustav): update preview to shadertoy-like preview
// todo(Gustav): custom logo

(() => {
  const code_div = document.querySelector<HTMLDivElement>('#code');
  const glsl_code = document.querySelector<HTMLDivElement>('#glsl-view');

  if(!code_div) {
    console.error("Failed to find code div");
    return;
  }
  if(!glsl_code) {
    console.error("Failed to find glsl");
    return;
  }

  Blockly.setLocale(En as any);
  const workspace = Blockly.inject(code_div, {
    toolbox: toolbox,
  });
  workspace.addChangeListener((x) => {
    console.log("changed", x.type);
    var code = javascriptGenerator.workspaceToCode(workspace);
    glsl_code.innerText = code;
  });

  Blockly.serialization.workspaces.load(startBlocks, workspace);
})();