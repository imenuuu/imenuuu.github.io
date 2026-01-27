import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-8 text-center">
            <span className="text-gradient">About</span>
          </h2>
          
          <div className="bg-dark-card rounded-lg p-8 shadow-xl">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              안녕하세요. 풀스택 개발자 <span className="text-white font-semibold">임현우</span>입니다.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              (주)엔에스원소프트에서 다양한 공공기관 및 인프라 프로젝트를 담당하며,
              실시간 모니터링 시스템과 고도화 프로젝트를 리드해왔습니다.
              백엔드와 프론트엔드 모두를 다루며, 전체적인 시스템 아키텍처를 설계하고 구현합니다.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              <span className="text-white font-semibold">"안되면 될 때까지"</span>라는 신념으로
              문제 해결에 몰입하며, 성능 최적화와 안정적인 시스템 구축에 집중합니다.
              새로운 기술을 학습하고 적용하는 것을 즐기며, 지속적인 성장을 추구합니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
