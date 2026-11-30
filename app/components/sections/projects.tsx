"use client";

import SectionContainer from '../ui/section-container';
import { Box, Typography, Grid } from '@mui/material';
import ProjectCard from '../ui/project-card';
import { projects, type ProjectCategory } from '@/app/lib/data/projects';

const groups: { label: string; category: ProjectCategory }[] = [
    { label: 'Service', category: 'service' },
    { label: 'Game', category: 'game' },
    { label: 'Other', category: 'other' },
];

export default function Projects() {
    const visibleGroups = groups
        .map((group) => ({
            ...group,
            items: projects.filter((project) => project.category === group.category),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <SectionContainer
            title="Projects"
            sectionid="projects"
            align="right"
            color="#f50057"
            textcolor="white"
          >
              <Box sx={{ p: 4 }}>
                  {visibleGroups.map((group, index) => (
                      <Box key={group.category} sx={{ mt: index === 0 ? 0 : 6 }}>
                          <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                              {group.label}
                          </Typography>
                          <Grid container spacing={3}>
                              {group.items.map((project) => (
                                  <Grid item xs={12} sm={6} md={4} key={project.id}>
                                      <ProjectCard project={project} />
                                  </Grid>
                              ))}
                          </Grid>
                      </Box>
                  ))}
              </Box>
        </SectionContainer>
    );
}
