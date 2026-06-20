import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';
import { Insight, InsightIconType, InsightStatus } from 'components/layout/InsightsPanel/insightsData';

type InsightPersonRaw = {
  name: string;
  initials: string;
  color: string;
  member_id?: number;
  photo_url?: string | null;
};

type InsightRaw = {
  id: string;
  tab: 'personal' | 'teams' | 'organization';
  status: InsightStatus;
  icon_type: InsightIconType;
  title: string;
  data_signal: string;
  recommendation: { action: string; outcome: string };
  persons: InsightPersonRaw[];
};

function mapRawToInsight(raw: InsightRaw): Insight {
  return {
    id: raw.id,
    tab: raw.tab,
    status: raw.status,
    iconType: raw.icon_type,
    title: raw.title,
    dataSignal: raw.data_signal,
    recommendation: raw.recommendation,
    persons: raw.persons?.map((p) => ({
      name: p.name,
      initials: p.initials,
      color: p.color,
      memberId: p.member_id,
      photoUrl: p.photo_url,
    })),
  };
}

export const insightsService = {
  getPersonalInsights: async (
    memberId: string,
    organizationId?: string,
  ): Promise<Insight[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${memberId}/insights/`,
    );
    return (data.data as InsightRaw[]).map(mapRawToInsight);
  },

  getSettings: async (organizationId?: string): Promise<InsightTabSettingsRaw[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(`/organizations/${orgId}/insights/settings/`);
    return data.data as InsightTabSettingsRaw[];
  },

  updateTabSettings: async (
    tab: string,
    patch: { generation_frequency?: string; data_horizon?: string },
    organizationId?: string,
  ): Promise<InsightTabSettingsRaw[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.patch(
      `/organizations/${orgId}/insights/settings/${tab}`,
      patch,
    );
    return data.data as InsightTabSettingsRaw[];
  },

  getTeamInsights: async (teamId: string, organizationId?: string): Promise<Insight[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/teams/${teamId}/insights/`,
    );
    return (data.data as InsightRaw[]).map(mapRawToInsight);
  },

  getOrgInsights: async (organizationId?: string): Promise<Insight[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(`/organizations/${orgId}/insights/`);
    return (data.data as InsightRaw[]).map(mapRawToInsight);
  },
};

export type InsightTabSettingsRaw = {
  tab: string;
  generation_frequency: string;
  data_horizon: string;
  frequency_label: string;
  horizon_label: string;
};
