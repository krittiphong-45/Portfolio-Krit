import { useEffect, useState } from 'react';

const GitHubLanguages = () => {
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const Api = `https://api.github.com/users/${ import.meta.env.VITE_NAME}/repos?per_page=100`;

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        // 1. ดึงข้อมูล Repositories ทั้งหมดของผู้ใช้
        const repoRes = await fetch(Api);
        const repos = await repoRes.json();

        // 2. สร้าง Object เพื่อเก็บจำนวน Repo ที่ใช้แต่ละภาษา
        const langMap = {};
        let totalValidRepos = 0;

        repos.forEach(repo => {
          if (repo.language) {
            langMap[repo.language] = (langMap[repo.language] || 0) + 1;
            totalValidRepos++;
          }
        });

        // 3. แปลงเป็น Array และเรียงลำดับจากมากไปน้อย
        const sortedLangs = Object.entries(langMap)
          .map(([name, count]) => ({
            name,
            count,
            percentage: ((count / totalValidRepos) * 100).toFixed(1)
          }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 4); // เอาแค่ Top 4 ตามรูป

        setLanguages(sortedLangs);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  if (loading) return <div className="text-white">Loading...</div>;

  // กำหนดสีให้แต่ละภาษา (Optional: สามารถทำ Mapping สีตาม GitHub Official ได้)
 const colorMap = {
    React: "bg-[#61DAFB]",
    "Node.js": "bg-[#339933]",
    MongoDB: "bg-[#47A248]",
    JavaScript: "bg-[#F7DF1E]",
    Tailwind: "bg-[#38B2AC]",
    HTML: "bg-[#E34F26]",
    CSS: "bg-[#1572B6]",
  };

  return (
    <div className="bg-gray-900 border border-gray-800  rounded-3xl p-8 text-white space-y-6 shadow-xl mt-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xl">🚀</span>
        <h2 className="text-xl font-bold">Top Languages</h2>
      </div>

      <div className="space-y-6">
        {languages.map((lang) => (
          <div key={lang.name} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="font-bold text-sm">{lang.name}</span>
              <span className="text-gray-400 text-sm">{lang.count} repos</span>
            </div>
            {/* Progress Bar Container */}
            <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full ${colorMap[lang.name] || colorMap.Default} transition-all duration-1000`} 
                style={{ width: `${lang.percentage}%` }}
              ></div>
            </div>
            <p className="text-gray-500 text-sm">{lang.percentage}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GitHubLanguages;