import React from 'react';
import { Section, SectionId } from '../types';
import PolynomialDemo from '../components/PolynomialDemo';
import DistributionDemo from '../components/DistributionDemo';
import CurseDemo from '../components/CurseDemo';

export const SECTIONS: Section[] = [
  {
    id: SectionId.INTRO,
    title: '1. 绪论 (Introduction)',
    subtitle: '模式识别的核心问题',
    content: (
      <div className="space-y-4">
        <p>
          寻找数据中模式的问题是一个基本的问题，有着很长的很成功的历史。例如，16世纪 Tycho Brahe 的大量的观测使得 Johannes Kepler 发现行星运行的经验性规律。
        </p>
        <p>
          模式识别领域关注的是利用计算机算法自动发现数据中的规律，以及使用这些规律采取将数据分类等行动。
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-4">
          <h4 className="font-bold text-blue-900 mb-1">关键概念：泛化 (Generalization)</h4>
          <p className="text-blue-800 text-sm">
            正确分类与训练集不同的新样本的能力叫做泛化。在实际应用中，输入向量的变化性是相当大的，所以泛化是模式识别的一个中心问题。
          </p>
        </div>
      </div>
    )
  },
  {
    id: SectionId.POLY_FIT,
    title: '1.1 多项式曲线拟合',
    subtitle: 'Polynomial Curve Fitting',
    content: (
      <div className="space-y-4">
        <p>
          我们以一个简单的回归问题开始。假设我们观察到一个实值输入变量 <span className="math-font">x</span>，我们想使用这个观察来预测实值目标变量 <span className="math-font">t</span> 的值。
        </p>
        <p>
          我们将使用下面形式的多项式函数来拟合数据：
        </p>
        <div className="bg-slate-800 text-white p-4 rounded-lg font-mono text-center text-sm my-4 overflow-x-auto">
          y(x, w) = w₀ + w₁x + w₂x² + ... + wₘxᴹ = Σ wⱼxʲ
        </div>
        <p>
          虽然多项式函数 <span className="math-font">y(x, w)</span> 是 <span className="math-font">x</span> 的非线性函数，但它是系数 <span className="math-font">w</span> 的线性函数。
        </p>
        <p className="font-semibold text-slate-800 mt-4">
          交互演示：过拟合与正则化
        </p>
        <p className="text-sm text-slate-600 mb-2">
          尝试调整阶数 <strong>M</strong>。注意当 M=9 时，虽然训练误差极低，但曲线剧烈震荡（过拟合）。此时开启 <strong>正则化</strong> 可以平滑曲线。
        </p>
        <PolynomialDemo />
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
          <h4 className="font-bold text-yellow-900 mb-1">过拟合 (Over-fitting)</h4>
          <p className="text-yellow-800 text-sm">
             如果 M 过大，模型会试图通过每一个噪声数据点，导致失去了对 underlying function (sin 2πx) 的泛化能力。
          </p>
        </div>
      </div>
    )
  },
  {
    id: SectionId.PROBABILITY,
    title: '1.2 概率论',
    subtitle: 'Probability Theory',
    content: (
      <div className="space-y-4">
        <p>
          概率论提供了量化和操作不确定性的数学框架。在模式识别中，不确定性由测量误差或数据集的有限大小引起。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-white p-4 rounded shadow border border-slate-200">
            <h5 className="font-bold text-slate-700 mb-2 border-b pb-2">加和规则 (Sum Rule)</h5>
            <p className="math-font text-center text-lg">p(X) = Σ_Y p(X, Y)</p>
          </div>
          <div className="bg-white p-4 rounded shadow border border-slate-200">
            <h5 className="font-bold text-slate-700 mb-2 border-b pb-2">乘积规则 (Product Rule)</h5>
            <p className="math-font text-center text-lg">p(X, Y) = p(Y|X)p(X)</p>
          </div>
        </div>
        <p>
          由此推导出著名的 <strong>贝叶斯定理 (Bayes' Theorem)</strong>:
        </p>
        <div className="bg-slate-800 text-white p-4 rounded-lg font-mono text-center text-lg my-4">
           p(Y|X) = p(X|Y)p(Y) / p(X)
        </div>
        
        <h4 className="text-lg font-bold text-slate-800 mt-8">1.2.4 高斯分布 (Gaussian Distribution)</h4>
        <p>
          连续变量一种最重要的概率分布是正态分布或高斯分布。
        </p>
        <DistributionDemo />
      </div>
    )
  },
  {
    id: SectionId.MODEL_SELECTION,
    title: '1.3 模型选择',
    subtitle: 'Model Selection',
    content: (
      <div className="space-y-4">
        <p>
          在实际应用中，我们不仅要找到模型参数的合适值（如多项式系数 w），还需要确定模型的复杂度（如多项式阶数 M）。
        </p>
        <p>
          如果数据量很大，模型选择很简单：使用验证集 (Validation Set)。但在数据有限的情况下，我们使用 <strong>交叉验证 (Cross Validation)</strong>。
        </p>
        <div className="my-6 p-6 bg-white border border-slate-200 rounded-xl">
           <h5 className="text-center font-bold text-slate-600 mb-4">S-折交叉验证 (S-fold Cross Validation)</h5>
           <div className="flex flex-col gap-2">
             {[1, 2, 3, 4].map(run => (
               <div key={run} className="flex w-full h-8 rounded overflow-hidden border border-slate-300">
                 <div className={`flex items-center justify-center text-xs font-bold text-white bg-slate-400 w-1/4 ${run===1 ? 'bg-red-500' : ''}`}>Run {run===1 ? '1 (Test)' : ''}</div>
                 <div className={`flex items-center justify-center text-xs font-bold text-white bg-slate-400 w-1/4 ${run===2 ? 'bg-red-500' : ''}`}>Run {run===2 ? '2 (Test)' : ''}</div>
                 <div className={`flex items-center justify-center text-xs font-bold text-white bg-slate-400 w-1/4 ${run===3 ? 'bg-red-500' : ''}`}>Run {run===3 ? '3 (Test)' : ''}</div>
                 <div className={`flex items-center justify-center text-xs font-bold text-white bg-slate-400 w-1/4 ${run===4 ? 'bg-red-500' : ''}`}>Run {run===4 ? '4 (Test)' : ''}</div>
               </div>
             ))}
           </div>
           <p className="text-xs text-slate-500 mt-2 text-center">红色块代表测试集，其余为训练集。对S次运行的结果取平均。</p>
        </div>
      </div>
    )
  },
  {
    id: SectionId.CURSE_DIM,
    title: '1.4 维度灾难',
    subtitle: 'The Curse of Dimensionality',
    content: (
      <div className="space-y-4">
        <p>
          在多项式曲线拟合中，我们只有一个输入变量 x。但对于实际模式识别应用，我们不得不处理高维空间。
        </p>
        <p>
          随着维度 D 的增加，体积迅速膨胀，数据变得极其稀疏。例如，高维球体的大部分体积都聚集在表面附近的一个极薄的壳层中。
        </p>
        <CurseDemo />
        <p>
          虽然维度灾难是一个严重的问题，但实际数据通常被限制在有着较低有效维度的流形 (Manifold) 上，这使得模式识别在实际中是可行的。
        </p>
      </div>
    )
  },
  {
    id: SectionId.DECISION,
    title: '1.5 决策论',
    subtitle: 'Decision Theory',
    content: (
      <div className="space-y-4">
        <p>
          推断 (Inference) 解决了学习概率分布 <span className="math-font">p(x, t)</span> 的问题。决策论则是关于如何在给定这些概率的情况下做出最优决策。
        </p>
        <h4 className="font-bold mt-4">最小化错误分类率</h4>
        <p>
          对于分类问题，我们的目标是最小化把 x 分到错误类别的可能性。直觉上，我们要选择具有最大 <strong>后验概率 (Posterior Probability)</strong> 的类别。
        </p>
        <div className="bg-slate-100 p-4 rounded-lg my-4">
           <h5 className="font-bold text-slate-700">拒绝选项 (Reject Option)</h5>
           <p className="text-sm text-slate-600 mt-2">
             在某些具有高度不确定性的区域（后验概率接近），避免做出决策可能比猜测更好。例如在医疗诊断中，如果不确定，可以交给人类专家。
           </p>
        </div>
      </div>
    )
  },
  {
    id: SectionId.INFO_THEORY,
    title: '1.6 信息论',
    subtitle: 'Information Theory',
    content: (
      <div className="space-y-4">
        <p>
          我们如何量化当我们观察到一个特定事件时收到的“信息”量？如果一个不太可能的事情发生了，我们收到的信息要多于一个很可能发生的事情。
        </p>
        <p>
          信息量与概率的对数有关： <span className="math-font">h(x) = -log₂p(x)</span>.
        </p>
        <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg my-4">
          <h4 className="font-bold text-indigo-900">熵 (Entropy)</h4>
          <p className="text-indigo-800 text-sm mb-2">
            随机变量 x 的平均信息量被称为熵：
          </p>
          <p className="text-center font-mono text-indigo-900 text-lg">H[x] = - Σ p(x) log₂p(x)</p>
        </div>
        <p>
           在连续变量的情况下，我们使用 <strong>微分熵 (Differential Entropy)</strong>。对于给定的方差，高斯分布是具有最大熵的分布。
        </p>
      </div>
    )
  }
];
