import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

function Page({ selectedMaskId, pageTitle, convCount = 0 }) {
  const { id } = useParams();

  useEffect(() => {
    console.log('selectedMaskId:', selectedMaskId);

    const recordPageVisit = async () => {
      try {
        const pageContent = {
          pageId: id,
          mask: { maskId: selectedMaskId },
          pageName: pageTitle,
          convCount: convCount,
          visitTime: new Date().toISOString(),
        };

        await fetch('http://localhost:8005/page', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(pageContent),
        });
      } catch (error) {
        console.error('记录页面访问失败:', error);
      }
    };

    recordPageVisit();
  }, [id, selectedMaskId, pageTitle, convCount]);

  return null; 
}

export default Page;
