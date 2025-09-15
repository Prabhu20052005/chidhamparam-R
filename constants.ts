import { Subject } from './types';
import { PythonIcon, HtmlIcon, CppIcon, DataStructuresIcon, JavaIcon, ProblemSolvingIcon, OfficeIcon, PhpIcon, WebDesignIcon, DbmsIcon, DataScienceIcon, OsIcon, FitIcon, NodejsIcon, SqlIcon, ApisIcon } from './components/icons/SubjectIcons';

export const SUBJECTS: Subject[] = [
  { name: 'Python', icon: PythonIcon },
  { name: 'HTML', icon: HtmlIcon },
  { name: 'C++', icon: CppIcon },
  { name: 'Data Structures', icon: DataStructuresIcon },
  { name: 'Java', icon: JavaIcon },
  { name: 'Problem Solving', icon: ProblemSolvingIcon },
  { name: 'Office Automation', icon: OfficeIcon },
  { name: 'PHP', icon: PhpIcon },
  { name: 'Web Designing', icon: WebDesignIcon },
  { name: 'DBMS', icon: DbmsIcon },
  { name: 'Data Science', icon: DataScienceIcon },
  { name: 'Operating System', icon: OsIcon },
  { name: 'FIT', icon: FitIcon },
  { name: 'Node.js', icon: NodejsIcon },
  { name: 'SQL', icon: SqlIcon },
  { name: 'APIs', icon: ApisIcon },
];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];