import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { FanOutResult, GraphData, GraphNode, GraphLink } from '../types';

interface KeywordGraphProps {
  data: FanOutResult[];
}

const KeywordGraph: React.FC<KeywordGraphProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Transform FanOutResult[] to GraphData
  const processData = (results: FanOutResult[]): GraphData => {
    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];
    
    // Central Hub
    const rootId = "Ads Account";
    nodes.push({ id: rootId, group: 0, val: 20 });

    results.forEach((res) => {
      // Original Term Node
      const originalId = res.originalTerm;
      // Avoid duplicate nodes if multiple inputs are same (unlikely but safe)
      if (!nodes.find(n => n.id === originalId)) {
        nodes.push({ id: originalId, group: 1, val: 10 });
        links.push({ source: rootId, target: originalId });
      }

      res.suggestions.forEach((sug) => {
        // Suggestion Node
        const sugId = sug.keyword;
        if (!nodes.find(n => n.id === sugId)) {
            nodes.push({ id: sugId, group: 2, val: 5, type: sug.intent });
        }
        links.push({ source: originalId, target: sugId });
      });
    });

    return { nodes, links };
  };

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: 600, // Fixed height or responsive
        });
      }
    };

    window.addEventListener('resize', updateDimensions);
    updateDimensions();

    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    const graphData = processData(data);
    const { width, height } = dimensions;

    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height]);

    // Yonego Brand Palette
    const color = d3.scaleOrdinal()
      .domain(["Informational", "Commercial", "Transactional", "Navigational", "root", "source"])
      .range(["#94a3b8", "#16B3E9", "#E2F11D", "#64748b", "#1D2D47", "#1D2D47"]);

    const simulation = d3.forceSimulation(graphData.nodes as d3.SimulationNodeDatum[])
      .force("link", d3.forceLink(graphData.links).id((d: any) => d.id).distance(80))
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius(30));

    const link = svg.append("g")
      .attr("stroke", "#e2e8f0")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(graphData.links)
      .join("line")
      .attr("stroke-width", 1.5);

    const node = svg.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .selectAll("circle")
      .data(graphData.nodes)
      .join("circle")
      .attr("r", (d) => d.group === 0 ? 18 : (d.group === 1 ? 12 : 7))
      .attr("fill", (d) => {
        if (d.group === 0) return "#1D2D47"; // Navy
        if (d.group === 1) return "#16B3E9"; // Cyan
        return color(d.type || "Commercial") as string;
      })
      .call(drag(simulation) as any);

    // Labels
    const labels = svg.append("g")
        .attr("class", "labels")
        .selectAll("text")
        .data(graphData.nodes)
        .enter()
        .append("text")
        .attr("pointer-events", "none") // Let clicks pass through to circles
        .attr("text-anchor", "middle")
        .attr("dy", (d) => d.group === 0 ? 32 : (d.group === 1 ? 26 : 16))
        .attr("font-size", (d) => d.group === 0 ? "16px" : (d.group === 1 ? "14px" : "12px"))
        .attr("font-weight", (d) => d.group === 0 ? "bold" : (d.group === 1 ? "600" : "normal"))
        .attr("font-family", "Plus Jakarta Sans, sans-serif")
        .attr("fill", "#1D2D47")
        .text((d) => {
            if (d.group === 2 && d.id.length > 20) return d.id.substring(0, 18) + "...";
            return d.id;
        });


    node.append("title")
      .text(d => d.id);

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);
      
      labels
        .attr("x", (d: any) => d.x)
        .attr("y", (d: any) => d.y);
    });

    function drag(simulation: d3.Simulation<d3.SimulationNodeDatum, undefined>) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

  }, [data, dimensions]);

  return (
    <div ref={containerRef} className="w-full h-[600px] border border-slate-200 rounded-3xl bg-white shadow-sm overflow-hidden relative">
      <div className="absolute top-4 right-4 flex flex-col gap-2 text-xs bg-white/95 p-4 rounded-xl border border-slate-100 shadow-sm backdrop-blur-sm z-10">
        <div className="font-bold text-[#1D2D47] mb-2 uppercase tracking-wider text-[11px] font-jakarta">Graph Legend</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#1D2D47]"></span> <span className="font-jakarta font-semibold text-[#1D2D47]">Account</span></div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#16B3E9]"></span> <span className="font-jakarta font-semibold text-[#1D2D47]">Converting Term</span></div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#E2F11D]"></span> <span className="font-jakarta font-semibold text-[#1D2D47]">Transactional</span></div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#16B3E9]"></span> <span className="font-jakarta font-semibold text-[#1D2D47]">Commercial</span></div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#94a3b8]"></span> <span className="font-jakarta font-semibold text-[#1D2D47]">Informational</span></div>
      </div>
      <svg ref={svgRef} className="w-full h-full"></svg>
    </div>
  );
};

export default KeywordGraph;