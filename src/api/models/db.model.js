import DBLocal from 'db-local';
const { Schema } = new DBLocal({ path:'../../db' });

const User = Schema('User', {
  _id: { type: 'string', primary: true, required: true },
  username: { type: 'string', unique: true, required: true },
  password: { type: 'string', required: true },
  createdAt: { type: 'date' },
});

export { User };