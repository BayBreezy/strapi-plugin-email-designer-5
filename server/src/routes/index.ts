import config from "../config";

/**
 * Admin routes are only available to authenticated admin users with the
 * "Access Email Designer" permission.
 */
export const adminPolicies = [
  "admin::isAuthenticatedAdmin",
  {
    name: "admin::hasPermissions",
    config: { actions: [`plugin::${config.pluginName}.menu-link`] },
  },
];

/**
 * The core email routes read and write the users-permissions email templates, so on top of the
 * plugin permission they also require the users-permissions permissions that Strapi itself
 * enforces for the same data. Saving needs read as well because the editor loads the template first.
 */
const usersPermissionsEmailRead = "plugin::users-permissions.email-templates.read";
const usersPermissionsEmailUpdate = "plugin::users-permissions.email-templates.update";

export const coreEmailReadPolicies = [
  ...adminPolicies,
  { name: "admin::hasPermissions", config: { actions: [usersPermissionsEmailRead] } },
];

export const coreEmailUpdatePolicies = [
  ...adminPolicies,
  {
    name: "admin::hasPermissions",
    config: { actions: [usersPermissionsEmailRead, usersPermissionsEmailUpdate] },
  },
];

export default {
  // Admin dashboard only routes (require an authenticated admin with the plugin permission)
  admin: {
    type: "admin",
    routes: [
      {
        method: "GET",
        path: "/templates",
        handler: "designer.getTemplates",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/templates/:templateId",
        handler: "designer.getTemplate",
        config: { policies: adminPolicies },
      },
      {
        method: "POST",
        path: "/templates/:templateId",
        handler: "designer.saveTemplate",
        config: { policies: adminPolicies },
      },
      {
        method: "DELETE",
        path: "/templates/:templateId",
        handler: "designer.deleteTemplate",
        config: { policies: adminPolicies },
      },
      {
        method: "POST",
        path: "/templates/duplicate/:sourceTemplateId",
        handler: "designer.duplicateTemplate",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/config/:configKey",
        handler: "config.getConfig",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/config",
        handler: "config.getFullConfig",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/core/:coreEmailType",
        handler: "designer.getCoreEmailType",
        config: { policies: coreEmailReadPolicies },
      },
      {
        method: "POST",
        path: "/core/:coreEmailType",
        handler: "designer.saveCoreEmailType",
        config: { policies: coreEmailUpdatePolicies },
      },
      {
        method: "GET",
        path: "/download/:id",
        handler: "designer.download",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/email/status",
        handler: "designer.getEmailStatus",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/email/sample-data/:type",
        handler: "designer.getSampleData",
        config: { policies: adminPolicies },
      },
      {
        method: "POST",
        path: "/email/test-send",
        handler: "designer.testSend",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/templates/:templateId/versions",
        handler: "version.getVersionHistory",
        config: { policies: adminPolicies },
      },
      {
        method: "GET",
        path: "/templates/:templateId/versions/:versionId",
        handler: "version.getVersion",
        config: { policies: adminPolicies },
      },
      {
        method: "POST",
        path: "/templates/:templateId/versions/:versionId/restore",
        handler: "version.restoreVersion",
        config: { policies: adminPolicies },
      },
      {
        method: "DELETE",
        path: "/templates/:templateId/versions/:versionId",
        handler: "version.deleteVersion",
        config: { policies: adminPolicies },
      },
    ],
  },
  // The content api routes
  "content-api": {
    type: "content-api",
    routes: [
      {
        method: "GET",
        path: "/templates",
        handler: "designer.getTemplates",
      },
      {
        method: "GET",
        path: "/templates/:templateId",
        handler: "designer.getTemplate",
      },
      {
        method: "GET",
        path: "/download/:id",
        handler: "designer.download",
      },
    ],
  },
};
