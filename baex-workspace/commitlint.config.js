module.exports = {
  // 1. Định nghĩa cách phân tách tin nhắn commit (Parser)
  parserPreset: {
    parserOpts: {
      // Regex này sẽ chia header thành: type, scope, taskid, và subject
      // Cấu trúc: type(scope)-(taskid): description
      headerPattern: /^(\w+)\(([\w-]+)\)-\((BAEUP-\d+)\):\s(.+)$/,
      headerCorrespondence: ['type', 'scope', 'taskid', 'subject'],
    },
  },

  // 2. Định nghĩa các quy tắc kiểm tra
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'poc'],
    ],
    'type-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'scope-empty': [2, 'never'],
    'taskid-enforce': [2, 'always'],
  },

  // 3. Tạo Plugin để kiểm tra riêng phần taskid
  plugins: [
    {
      rules: {
        'taskid-enforce': (parsed) => {
          const { taskid } = parsed;
          // Kiểm tra xem taskid có tồn tại và đúng định dạng BAEUP-số không
          if (taskid && /^BAEUP-\d+$/.test(taskid)) {
            return [true];
          }
          return [
            false,
            'Task ID không hợp lệ! Định dạng đúng phải là (BAEUP-1234). Ví dụ: feat(abc)-(BAEUP-2009): description',
          ];
        },
      },
    },
  ],
};
