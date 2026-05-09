"use client";

import SectionContainer from '../ui/section-container';
import { Box, Typography, Grid } from '@mui/material';
import ProjectCard from '../ui/project-card';
import { projects } from '@/app/lib/data/projects';

export default function Projects() {
    const splitIndex = Math.max(projects.length - 2, 0);
    const mainProjects = projects.slice(0, splitIndex);
    const otherProjects = projects.slice(splitIndex);

    return (
        <SectionContainer
            title="Projects"
            sectionid="projects"
            align="right"
            color="#f50057"
            textcolor="white"
          >
              <Box sx={{ p: 4 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                      Service
                  </Typography>
                  <Grid container spacing={3}>
                      {mainProjects.map((project) => (
                          <Grid item xs={12} sm={6} md={4} key={project.id}>
                              <ProjectCard project={project} />
                          </Grid>
                      ))}
                  </Grid>
                  {otherProjects.length > 0 && (
                      <>
                          <Typography variant="h6" sx={{ mt: 6, mb: 2, fontWeight: 700 }}>
                              Other
                          </Typography>
                          <Grid container spacing={3}>
                              {otherProjects.map((project) => (
                                  <Grid item xs={12} sm={6} md={4} key={project.id}>
                                      <ProjectCard project={project} />
                                  </Grid>
                              ))}
                          </Grid>
                      </>
                  )}
              </Box>
        </SectionContainer>
    );
}