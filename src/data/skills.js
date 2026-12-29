// Skill categories with simple-icons CDN badges. Edit freely.
const icon = (slug, color) => ({
  src: `https://cdn.simpleicons.org/${slug}/${color}`,
  alt: slug,
});

export const skillCategories = [
  {
    title: 'Frontend',
    accent: 'from-brand-purple to-brand-violet',
    skills: [
      { name: 'HTML5', ...icon('html5', 'E34F26') },
      { name: 'CSS3', ...icon('css3', '1572B6') },
      { name: 'JavaScript', ...icon('javascript', 'F7DF1E') },
      { name: 'React.js', ...icon('react', '61DAFB') },
      { name: 'Tailwind CSS', ...icon('tailwindcss', '38BDF8') },
    ],
  },
  {
    title: 'Backend',
    accent: 'from-blue-500 to-brand-purple',
    skills: [
      { name: 'Node.js', ...icon('nodedotjs', '5FA04E') },
      { name: 'Express.js', ...icon('express', 'CCCCCC') },
      { name: 'Python', ...icon('python', '3776AB') },
      { name: 'Go', ...icon('go', '00ADD8') },
      { name: 'Rust', ...icon('rust', 'F74C00') },
    ],
  },
  {
    title: 'Database',
    accent: 'from-brand-violet to-blue-400',
    skills: [
      { name: 'MongoDB', ...icon('mongodb', '47A248') },
      { name: 'PostgreSQL', ...icon('postgresql', '4169E1') },
      { name: 'MySQL', ...icon('mysql', '4479A1') },
    ],
  },
  {
    title: 'Tools',
    accent: 'from-fuchsia-500 to-brand-violet',
    skills: [
      { name: 'Git', ...icon('git', 'F05032') },
      { name: 'GitHub', ...icon('github', 'FFFFFF') },
      { name: 'VS Code', ...icon('visualstudiocode', '007ACC') },
      { name: 'Postman', ...icon('postman', 'FF6C37') },
    ],
  },
];
